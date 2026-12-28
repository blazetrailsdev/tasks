---
title: "Reading rows through the better-sqlite3 engine costs over twice the driver"
status: draft
updated: 2026-12-28
rfc: "0352-sqlite3"
cluster: null
packages: []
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

Found from trailmap#308. Reading six columns of 20,798 rows (`stories`) on better-sqlite3, best of 8, on a loaded box:

| read                                              | ms  |
| ------------------------------------------------- | --- |
| better-sqlite3 itself, `prepare(sql).raw().all()` | 69  |
| better-sqlite3 itself, `.raw().iterate()`         | 108 |
| `connection.selectAll(sql)`                       | 162 |
| `Story.pluck(...)` of the same six columns        | 224 |

So `pluck`'s casting is the smaller part: most of the gap is under `selectAll`. trailmap ranks over whole tables, and keeps the result between requests (`app/models/snapshot.ts`) because rebuilding it costs 0.8-1.4 s.

`packages/sqlite3/lib/engine/better-sqlite3.ts:150` (`step`) takes one row at a time from `stmt.iterate` (`:162`). Each step goes through `withBusyHandler` (`packages/sqlite3/lib/engine/busy-handler.ts:9`) and `locked`, which reads the native getter `raw.inTransaction` twice (`:194`, `:196`), and then `columnIntegers`. A CPU profile of the reads put that `step` first and the `inTransaction` getter second among non-loader frames. A bare loop calling the getter once a row added only about 9 ms, so treat the split between those costs as unproven. `:267` already reads a whole result with `stmt.all()` on another path.

Expected shape: a read to the end costs close to the driver's own `raw().all()`. The first step still takes the busy handler and records the lock; later rows need neither.

## Acceptance criteria

- [ ] A benchmark reads about 20,000 rows through `selectAll` and through the bare driver, and records both.
- [ ] A SELECT read to its end does not run the busy handler and the transaction check once per row, or the reason it must is recorded here.
- [ ] Busy, deadlock (`isDeadlock`) and early-close behaviour keep their existing tests.
