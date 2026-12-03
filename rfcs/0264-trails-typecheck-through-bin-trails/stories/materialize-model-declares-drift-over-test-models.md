---
title: "materialize-model-declares-drift-over-test-models"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps:
  - materialize-model-declares-commit-drift-lint-clean
deps-rfc: []
est-loc: null
priority: null
pr: trails#11042
claim: "2026-12-03T11:11:45Z"
assignee: "materialize-model-declares-drift-over-test-models"
blocked-by: null
closed-reason: null
---

## Context

Found while working materialize-model-declares-reads-a-namespaces-file-that-does-not-exist.
Once `packages/activerecord/scripts/materialize-model-declares.ts` stops reading the
nonexistent `test/models/namespaces.ts`, running it over `test/models/` writes
large drift: `developer.ts` +6427 lines and `topic.ts` +345 lines (for example an
`export interface Topic` with the `heading` attribute's dirty-tracking readers,
plus `PrimaryKeyValue` / `Time` type imports). The script had not run since the
models were last edited, so the materialized declares are stale or the script
over-emits (6427 lines for one model suggests duplicated interfaces).

## Acceptance criteria

- Find why `developer.ts` gains ~6400 lines (duplication vs. genuine missing declares) and fix the script if it over-emits.
- Running the script over `test/models/` then leaves the tree unchanged, with any genuine drift committed.
