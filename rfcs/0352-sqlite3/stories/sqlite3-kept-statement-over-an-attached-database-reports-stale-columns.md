---
title: "better-sqlite3: a kept statement over an attached database reports stale columns"
status: draft
updated: 2026-12-29
rfc: "0352-sqlite3"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A statement kept open over an attached database reports its old column count
for good after another connection changes the table, while its rows are current.

`poolVerify` (`packages/sqlite3/lib/engine/better-sqlite3.ts:164`) returns early
when `entry.source !== "main"`, before it drops `entry.columns`. `columns()`
(`:287`) then keeps answering the cached list, and `all()` never drops it. Only
`step()` does (`:379`), and only for a pooled entry.

Reproduced at the head of trails#12038: `ATTACH` a file as `aux1`, prepare
`SELECT * FROM aux1.u`, run it with `resetBang` + `toA`, let another connection
run `ALTER TABLE u ADD COLUMN b DEFAULT 2`, then run it three more times. Each
run answers `[1, [[1, 2]]]`: `columnCount()` is 1 for a two-column row. The same
statement on a main table answers `[2, [[1, 2]]]`.

The gem keeps no copy: `column_count` is `sqlite3_column_count(ctx->st)`
(`vendor/sqlite3/v2.9.4/ext/sqlite3/statement.c:383`), which is current once the
step has re-prepared the statement.

## Acceptance criteria

- A kept statement whose `source` is not `"main"` answers the current
  `columnCount`, `columns` and `types` after a run that follows another
  connection's schema change.
- A test in `packages/sqlite3/test/engine-better-sqlite3.trails.test.ts` runs
  the scenario above and fails without the change.
- The existing pool tests still pass, including "reads a kept statement's column
  list once it has run, until the schema changes" for a main table.
