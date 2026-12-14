---
title: "activerecord: loadAsync's prerequisite arm floats under the adapter lock and repeats the drain's guard"
status: draft
updated: 2026-12-02
rfc: "0189-activerecord-surfaced-deviations"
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

trails#10997 added a second lock-held arm to `Relation#loadAsync`
(`packages/activerecord/lib/relation.ts`). When a prerequisite is owed (schema
unloaded, a `DeferredIdsIn` / `DeferredIdsNotIn` predicate, or a deferred
distinct-PK `from`), the relation is scheduled behind
`c.lock.synchronize(async () => { ensureSchemaLoaded; drain; execMainQuery(async) })`.
Rails' `load_async`
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/relation.rb:1148-1164`)
calls `exec_main_query(async: !c.current_transaction.joinable?)` in line inside
`with_connection`, with no lock and no prerequisites.

Two pieces of debt came with it:

- **The `synchronize` call.** It is there so a `COMMIT` / `ROLLBACK` issued
  after `loadAsync` returns queues behind the scheduled query (test: "a
  relation scheduled behind its prerequisites runs inside the transaction that
  scheduled it", `test/cases/relation/load-async.trails.test.ts`). It shares
  the method's `@inventedArm synchronize — CONVERGEABLE
load-async-null-executor-arm-floats-its-load-under-the-adapter-lock` receipt,
  but that story's body describes only the null-executor arm. Whatever the
  operator rules there must be applied to this arm too.
- **The inline owed check.** `loadAsync` repeats the guard at the top of
  `_materializeDeferredDistinctPkPredicates` (same file), because the drain's
  queries must start inside the lock entry: started outside and awaited inside,
  they deadlock on the monitor. The two guards can drift.

## Acceptance criteria

- The operator's ruling on
  `load-async-null-executor-arm-floats-its-load-under-the-adapter-lock` is
  applied to the prerequisite arm: either both arms lose the `synchronize`
  call, or both receipts become `PERMANENT` against one ratified section.
- `loadAsync` and `_materializeDeferredDistinctPkPredicates` decide "is a
  drain owed" from one place, with no helper Rails does not have left
  unreceipted.
- The "load_async prerequisites" tests still pass on PostgreSQL and MariaDB.
