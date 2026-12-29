---
title: "trailmap: StatsSyncRecord connects through connectsTo, like Hub and Stats"
status: draft
updated: 2026-12-29
rfc: "0136-trailmap"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`app/models/stats-sync/stats-sync-record.ts` is the last model connected by hand: `config/initializers/stats-sync-database.ts` calls `establishConnection(statsSyncDatabaseConfig())` in a `toPrepare` block without awaiting it, and the class assigns `connectionSpecificationName` itself. trailmap#309 moved `Hub` and `Stats` to `connectsTo`.

What stands in the way is configuration: `config/database.ts` has a `statsSync` entry only under `production`, and `test/test-helper.ts` gives each worker its own file through `STATS_SYNC_DB`.

## Acceptance criteria

- `statsSync` is an entry in every environment, and `StatsSyncRecord` connects with `await StatsSyncRecord.connectsTo({ database: { writing: ":statsSync" } })` after its class body.
- `config/initializers/stats-sync-database.ts` and the assigned `connectionSpecificationName` are deleted.
- In the suite each worker still has its own stats sync file, built by the framework's per-worker setup if it can be.
- A development reload keeps the connection.
