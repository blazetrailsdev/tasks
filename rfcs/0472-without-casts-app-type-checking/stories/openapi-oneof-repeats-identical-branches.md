---
title: "Generated OpenAPI oneOf repeats identical branches, so every body of that shape drifts"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12027
claim: "2026-12-29T14:45:40Z"
assignee: "editor-plugin-reports-a-promise-as-a-view-condition"
blocked-by: null
closed-reason: null
---

## Context

Found by trailmap's drift test (story trailmap-drift-test-covers-parity-data). `ParityGraphsController#data` renders `{ error }` from three different `return`s and the full payload from a fourth. trails' generated OpenAPI (`tmp/openapi.json`, `/graphs/parity/data`) emits a `oneOf` with three byte-identical `{ error: string }` branches plus the payload. Any error body matches three branches, so `oneOf` rejects it and the test environment's drift check logs drift for a response the controller is right to send.

## Acceptance criteria

- The schema generator dedupes identical branches before emitting `oneOf` (or emits `anyOf` when branches can overlap).
- A test in the generator's package: an action rendering the same JSON shape from two returns produces one branch, and a body of that shape validates.
