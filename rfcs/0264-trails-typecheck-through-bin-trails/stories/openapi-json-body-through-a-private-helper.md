---
title: "openapi-json-body-through-a-private-helper"
status: in-progress
updated: 2026-12-05
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11137
claim: "2026-12-05T05:05:34Z"
assignee: "openapi-json-body-through-a-private-helper"
blocked-by: null
closed-reason: null
---

## Context

trails#11081 made `findRenders` (`packages/trails-tsc/lib/plugins/openapi.ts`) resolve a status passed to a private render helper at each call site, through `bound` (parameter symbol → call argument). The `json` body is still typed from the helper's declared parameter types. trailmap#249 returned `PushTestsController#deliver` to the Rails shape, `_answer(ok, message, status)` (Rails: `answer`, `render json: { ok:, message: }, status:`). The schema lost `ok`'s `const: true` / `const: false`: `ok: boolean` documents only `boolean`. A generic `<Ok extends boolean>` produced empty bodies.

## Acceptance criteria

- A `render({ json })` inside a private helper types each body property bound to a helper parameter from the argument at each call site (the literal `true` / `false` keeps its `const`).
- With trailmap's `_answer`, `tmp/openapi.json` again matches the pre-trailmap#249 document for `POST /push-test`.
- Covered by a test in `packages/trails-tsc/test/plugins/`.
