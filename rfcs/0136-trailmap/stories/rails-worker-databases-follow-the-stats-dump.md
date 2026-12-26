---
title: "The Rails suite rebuilds its worker databases when the stats dump changes"
status: draft
updated: 2026-12-26
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`bin/rails test` keeps one stats database per parallel worker (`rails/storage/test_stats.sqlite3-<n>`). Rails rebuilds each only when the checksum of its schema file changes, stored as `schema_sha1` in `ar_internal_metadata`. That file is `rails/db/stats_schema.rb`, a loader that reads `db/statsSync_schema.ts`, so a change to the dump alone never changes the checksum.

After trailmap#297 added a column, 598 tests ran against the old schema and failed with `no such column: repository`, although `bin/rails db:test:prepare` had updated `test_stats.sqlite3` itself. Deleting `rails/storage/test_stats.sqlite3-*` fixes it. CI starts without the files, so it only happens in a checkout that has run the suite before.

## Acceptance criteria

- [ ] After a change to `db/statsSync_schema.ts`, `bin/rails test` passes in a checkout whose worker databases were built before it, with no manual step.
- [ ] A run with no schema change does not rebuild them.
