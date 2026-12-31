---
title: "activerecord: queries that overlap in one request are counted once in db_runtime"
status: in-progress
updated: 2026-12-31
rfc: "0479-running-an-app-in-production"
cluster: errors-and-logs
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12126
claim: "2026-12-31T17:00:26Z"
assignee: "correct-the-types-the-casts-with-many-callers-hide"
blocked-by: null
closed-reason: null
---

## Context

A request that runs queries under `Promise.all` reports more database time than the request took. Each `sql.active_record` event's whole duration is added to one sum (`packages/activerecord/lib/runtime-registry.ts:63`, `stats.sqlRuntime += runtime`), so overlapping queries are counted once each. Rails does the same addition (`vendor/rails/v8.0.5.2/activerecord/lib/active_record/runtime_registry.rb`, the `monotonic_subscribe` block), but there a request's synchronous queries run one after another on its thread and cannot overlap. In trails, overlapping awaits are ordinary application code.

Seen in trailmap (trailmap#290), in lograge's line and before it in the framework's own `Completed` line:

```text
method=GET path=/rfcs ... duration=636.71 view=45.32 db=916.80
method=GET path=/backlog ... duration=276.94 view=6.62 db=362.98
```

Probe on 0.1.0-alpha0.18, sqlite3 `:memory:`, one connection, the same `selectAll` run once and then four times in `Promise.all`:

```text
{ n: 1, elapsed: 3292.4, sqlRuntime: 3287.9, queries: 1 }
{ n: 4, elapsed: 5243.9, sqlRuntime: 16279.5, queries: 4 }
```

`cleanupViewRuntime` subtracts the same sum from the view time (`packages/activerecord/lib/trailties/controller-runtime.ts:55-58`, `return elapsed - queriesRt`), so by reading, overlapping queries inside a render can make `view_runtime` too small or negative. That half was not reproduced.

## Expected shape

`db_runtime` is the time during which at least one of the request's queries was running: overlapping intervals count once, and sequential queries add up exactly as in Rails. `Stats` keeps Rails' names and readers. `queriesCount` is unaffected.

## Acceptance criteria

- [ ] Queries run in `Promise.all` give a `sqlRuntime` no larger than the elapsed time around them.
- [ ] Sequential queries still give the sum of their durations.
- [ ] A template render that overlaps queries never reports a negative `view_runtime`; a test covers it.
- [ ] `loadAsync` queries keep the `asyncSqlRuntime` accounting Rails has.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Ran on `node-sqlite`: one query took 702 ms and counted 706 ms. The same query four times in `Promise.all` took 3,028 ms and counted 9,204 ms.
