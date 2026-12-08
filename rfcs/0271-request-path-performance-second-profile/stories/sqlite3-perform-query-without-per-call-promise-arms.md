---
title: "SQLite3 perform_query without per-call promise arms"
status: in-progress
updated: 2026-12-07
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#11247
claim: "2026-12-07T23:37:30Z"
assignee: "conduit-trace-gc-reaches-the-serving-process"
blocked-by: null
closed-reason: null
---

## Context

trails#11232 made SQLite3 `perform_query` (`packages/activerecord/lib/connection-adapters/sqlite3/database-statements.ts`) await each engine call (`resetBang`, `bindParams`, `step`, `columns`, `toA`, `close`, `changes`) only when the engine returns a promise. Each call site now has an `x instanceof Promise ? await x : x` arm under `@perf 5% — PERMANENT` (promises per feed request, 192.5 → 182).

Rails' body is straight-line synchronous calls (`vendor/rails/v8.0.5.2/activerecord/lib/active_record/connection_adapters/sqlite3/database_statements.rb:78-114`). A paired rig run (3 rounds, 200 users) found no measurable CPU difference from this change together with the monitor fast path: −0.1%, range −0.8 to +0.2.

## Converged shape

`perform_query` reads as Rails' straight-line body. Either the engine interface answers synchronously on synchronous engines, so the body needs no `await`, or the body awaits every call as before. In both cases the per-call promise arms go.

## Acceptance criteria

- The `instanceof Promise` arms and their `@perf` tag are removed.
- The SQLite3 adapter tests pass on every engine CI runs.
