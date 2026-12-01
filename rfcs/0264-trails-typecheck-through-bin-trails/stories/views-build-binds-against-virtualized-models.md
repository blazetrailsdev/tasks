---
title: "The views build and openapi type-check against un-virtualized models; share one virtualized program"
status: done
updated: 2026-12-01
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: follow-ups
packages: [trails-tsc]
deps: [extract-tsc-core-package]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#10960
claim: "2026-12-01T13:39:05Z"
assignee: "composed-ts-plugin-models-and-views"
blocked-by: null
---

## Context

`build-views.ts:145-152` builds a TS 5.9 program over the shims, controllers,
mailers and helpers, and reads checker types in `bindCheckedTypes`. Models are
loaded transitively without the AR virtualizer, so a view ivar's bound type
may be missing its schema attributes.

`plugins/openapi.ts:625` (and `:539`) builds another plain TS 5.9 program
with the same gap. RFC 0261 types render bodies from model types
(`Serialized` / `SerializedJson`), so a model with no `declare` lines (the
generated-app default) probably yields a document without its schema
columns. This has not been confirmed on a real app yet.

RFC § Design, "OpenAPI".

## Acceptance criteria

- [ ] A fixture app with declare-free models and one `render({ json })`
      action shows the gap: the OpenAPI component and the view ivar type are
      missing schema columns on main. The test must fail on main.
- [ ] tsc-core exposes one virtualized-program step (it takes `TscPlugin`s and
      returns a program). Both `buildViews` and `buildOpenapi` use it.
- [ ] The AR plugin is supplied only when activerecord-cli resolves, through
      a dynamic import, so the views package gains no hard models dependency.
- [ ] After the change, the fixture's component and ivar type carry the
      schema columns.
