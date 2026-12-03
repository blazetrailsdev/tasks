---
title: "openapi: fetch array/object defaults and allOf integers in the request body"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11042
claim: "2026-12-03T11:11:45Z"
assignee: "materialize-model-declares-drift-over-test-models"
blocked-by: null
closed-reason: null
---

## Context

Left over from trails#11032's review (findings W, X, Y) in `packages/trails-tsc/lib/plugins/openapi.ts`:

- The request body's `wrap` restores `integer` only in top-level `schema.properties`. When `topLevelMembers(permitted)` is undefined, the body type is `(permitted) & { … }`, which emits `allOf`, so a `fetch("page", 1)` key stays `number`.
- `readType` maps a non-number, non-boolean `fetch` default to `"string"`. So `params.fetch("tags", [])` and `params.fetch("meta", {})` are documented as `string`. Rails' `fetch(key, default)` returns the default's own type (`actionpack/lib/action_controller/metal/strong_parameters.rb:828-835`).
- `openapi.test.ts`'s `/hooks/nested` response check uses `toMatchObject`, which hides an extra status. The `bare` loop's `location ? located(...) : headersFor(...)` is redundant, because `located` already checks `bare.get(status)`.

## Acceptance criteria

- `integer` is restored inside `allOf` arms too.
- An array or object `fetch` default emits `array` / `object`, or leaves the key untyped.
- The `/hooks/nested` check uses `toEqual` with the 301's `content` spelled out, and the `bare` loop calls `located` without the ternary.
