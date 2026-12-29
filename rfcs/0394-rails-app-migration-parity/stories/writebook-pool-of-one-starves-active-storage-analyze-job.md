---
title: "writebook-pool-of-one-starves-active-storage-analyze-job"
status: in-progress
updated: 2026-12-29
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12042
claim: "2026-12-29T22:15:43Z"
assignee: "app-migration-readiness-mixed-shallow-nesting"
blocked-by: null
closed-reason: null
---

## Context

`examples/electron-writebook/config/database.ts:1` sets `maxConnections: 1`; writebook's
`config/database.yml:3` sets `pool: 10`. In production `ActiveStorage::AnalyzeJob` runs on the
async adapter while `db/seeds.ts` holds the only connection, and fails with
`ActiveRecord::ConnectionTimeoutError` after 5 seconds. After `trails db:prepare` on an empty
production database the seeded covers' `active_storage_blobs.metadata` is `{"identified":true}`,
with no `analyzed`, width or height. The job had no logger until the app loaded
`@blazetrails/trailties/trailties/active-job`, so the failure was silent.

## Acceptance criteria

- `config/database.ts` has the pool size of writebook's `database.yml`.
- After `trails db:prepare` on an empty production database, each seeded cover's blob is analyzed
  and no job logs `ActiveRecord::ConnectionTimeoutError`.
