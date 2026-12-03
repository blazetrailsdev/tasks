---
title: "trails-tsc openapi: Record<string, Model> becomes a component named Model_<hash>"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11030
claim: "2026-12-02T23:56:47Z"
assignee: "auto-import-writes-a-default-import-for-a-default-exported-model"
blocked-by: null
closed-reason: null
---

## Problem

`componentFor` in `packages/trails-tsc/lib/plugins/openapi.ts` treats any generic
type alias that has a model among its type arguments as a variant of that model,
and names the component `<Model>_<fnv(other arguments)>`. That is right for a
serializer alias that wraps one model with options. It is wrong for a container
alias such as `Record<string, Check>`: the component is a map of `Check`, yet it
is named after `Check`.

Found in trailmap (trailmap#231). `ProbesController#ready` renders
`{ status, failing, checks }` with `checks: Record<string, Check>`, and the
document gets:

```text
components.schemas.Check_17c16538 = { type: object, additionalProperties: <Check's shape> }
```

`17c16538` is FNV-1a of the text `string`, the alias's non-model argument. The
name is deterministic for a given source, so it does not churn between
regenerations, but it tells a reader the schema is `Check` when it is a map of
`Check`, and the hash carries no meaning a reader can recover.

## Expected

A container alias (`Record`, `Partial`, `Readonly`, `Array`-likes, any alias
that is not itself a model wrapper) over a model does not produce a component
named after the model. Either the container is emitted inline with a `$ref` to
the model's own component, or it is named for what it is. `Check` itself gets
the component `Check`.

## Acceptance criteria

- A body containing `Record<string, M>` for a model or interface `M` emits
  `additionalProperties: { $ref: "#/components/schemas/M" }` inline, and a
  component `M`, with no `M_<hash>` component.
- A serializer alias with options keeps its current `<Model>_<hash>` naming.
- A test in `packages/trails-tsc/test/plugins/` covers both cases.
