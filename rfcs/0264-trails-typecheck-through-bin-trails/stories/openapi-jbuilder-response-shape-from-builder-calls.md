---
title: "openapi-jbuilder-response-shape-from-builder-calls"
status: in-progress
updated: 2026-12-04
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps:
  - jbuilder-templates-virtualized-for-typecheck
deps-rfc: []
est-loc: null
priority: null
pr: trails#11081
claim: "2026-12-04T02:46:27Z"
assignee: "jbuilder-partial-bang-render-sites"
blocked-by: null
closed-reason: null
---

## Context

trails#11049 documents an implicit or explicit jbuilder render (`implicit_render.rb:35-61`) as an untyped 200/`status` `application/json` response with a warning, because templates had no typed form. With `jbuilder-templates-virtualized-for-typecheck`, each template's builder calls can be read with the checker in `packages/trails-tsc/lib/plugins/openapi.ts`.

## Acceptance criteria

- The openapi plugin derives a response schema from the template's builder calls:
  - `json.key(value)` → property `key` typed as `value`;
  - `json.key(() => …)` → nested object;
  - `json.extractBang(model, "a", "b")` → an object schema of `Pick<Model, "a" | "b">`'s properties, inlined (a `Pick` is never a model component, so it is not a `$ref`);
  - `json.arrayBang(coll, …)` → array of the element shape;
  - `json.partialBang("x", { … })` → recurse into `_x.json.jbuilder`.
- The derived type goes through the existing `body()` / component path, so models become `$ref`s.
- `mergeBang`, computed keys and anything else unrecognised keep today's untyped response and warning.
- The openapi-formats fixture templates gain typed schemas; one template with an unrecognised call keeps the warning.
