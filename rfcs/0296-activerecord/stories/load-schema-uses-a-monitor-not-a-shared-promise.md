---
title: "Base.loadSchema takes a load-schema monitor instead of sharing one in-flight promise"
status: draft
updated: 2026-12-30
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails' `load_schema` returns when the schema is loaded, then takes `@load_schema_monitor` and loads on its own thread, checking again inside the monitor (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/model_schema.rb:550-562`).

`Base.loadSchema` (`packages/activerecord/lib/base.ts`, `static async loadSchema`) shares one in-flight promise instead (`_schemaLoadPromise`). A holder that queues for a pinned connection's lock can deadlock with a waiter that owns it, so trails#12044 added an arm Rails does not have: a caller that owns the connection's lock loads for itself, unless the shared load was started under that lock too (`_schemaLoadOwnedLock`). `parity:api:arms:throws` does not compare this declaration, so the arm has no `@inventedArm` receipt, and this story records it.

One case is still open (review of trails#12044; read from the code, not reproduced). `_schemaLoadOwnedLock` records that the lock was owned when the load started, not that it still is. If the transaction ends while its load is pending, as in `Promise.all([Cold.loadSchema(), somethingThatRejects()])`, the load queues for the lock again. A second flow that takes the lock and calls `loadSchema` then reads `true`, awaits the load, and can hit the original deadlock.

`initializeLoadSchemaMonitor` in `packages/activerecord/lib/model-schema.ts` is an empty body today.

## Acceptance criteria

- `loadSchema` has Rails' shape: the guard, a monitor from `initializeLoadSchemaMonitor`, the second guard, then `loadSchema!`. `_schemaLoadPromise` and `_schemaLoadOwnedLock` are deleted.
- The lock order between that monitor and the connection's lock cannot deadlock on a pinned connection. The tests under "a schema load two flows want on one pinned connection" in `packages/activerecord/test/cases/model-schema-load.trails.test.ts` still pass on SQLite, PostgreSQL and MariaDB.
- A test covers the case above, where a transaction ends with its load pending and another flow takes the lock.
- A failed load still leaves the next caller free to load.
