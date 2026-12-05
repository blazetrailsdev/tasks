---
title: "request-graph-outlives-a-scavenge-interval"
status: blocked
updated: 2026-12-05
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-05T03:51:34Z"
assignee: "callbacks-catch-frame-request-profile-measurement"
blocked-by: "needs the RFC 0271 load rig (c7i.4xlarge, k6, Rails side-by-side boot) for --trace-gc growth at 4,000 users and a young-survivor heap snapshot; k6 is absent from the agent host"
closed-reason: null
---

## Context

Measured 2026-12-04 on the bench rig (c7i.4xlarge, server on one physical core, 4,000 users,
`examples/conduit` at trails `3947d46284`), following
`garbage-promoted-every-scavenge-stalls-the-event-loop-every-five-seconds`:

- Reusing native statements (a hook memoizing better-sqlite3 `Database#prepare` by SQL) left
  per-scavenge heap growth unchanged: 2.60 MB/scavenge in both runs. The feed query is not
  preparable in Rails either: its select list holds `SqlLiteral`s, and
  `vendor/rails/v8.0.5.2/activerecord/lib/arel/visitors/to_sql.rb:766-767` sets
  `collector.preparable = false`, so `perform_query` prepares and closes it per call
  (`sqlite3/database_statements.rb:93-107`).
- A sampling heap profile with `includeObjectsCollectedByMinorGC: false,
includeObjectsCollectedByMajorGC: true` (objects that survived a scavenge, whether or not a
  later mark-compact freed them) holds 30.8 KB per request: the whole request graph.
  `buildRequest` (`trailties/engine.ts`) 10%, `Map` 9%, `Base` construction 7%, `toJSON` 5%,
  `instantiateInstanceOf` 5%, `processHeader` 3%, rackup's node handler 3%, better-sqlite3
  rows and `prepareStatement` 5%, `columnIntegers` 2%.
- The same profile without major-GC'd objects, stopped mid-load, holds 0.6 KB per request,
  all socket and parser state. So the graph is not retained per keep-alive socket; it lives
  past a scavenge interval (about 150 ms at `--max-semi-space-size=32`) and dies before the next
  mark-compact (about 5 s). Doubling the semi-space doubles growth per scavenge (story data), so
  promoted bytes per second are constant: a lifetime in the 0.15-5 s range, not bad luck.

## Acceptance criteria

- Name what holds a finished request's objects for 0.15-5 s (candidates: the rack handler's
  `threadPool` queue in `packages/rackup/lib/handler/node.ts` `_process`, a timer or
  instrumentation buffer, executor/`Current` state), with a retainer path from a heap snapshot
  taken while the objects are still young-surviving (for example `--trace-gc-object-stats`, or a
  snapshot with `--no-scavenge-task` and a forced minor GC only).
- This runs on the agent host: `examples/conduit` under a Node load generator (for example
  `autocannon`) with keep-alive connections and think time, and `--trace-gc`. The challenge's
  k6 `load.js` and the c7i rig are not needed to find the retainer.
- Release them at request end, or record why they stay, and show per-scavenge growth before and
  after on the agent-host load.
- The rig re-measurement (growth at 4,000 users and p99 against Rails on one boot) belongs to
  `rebench-after-second-profile-fixes`.
