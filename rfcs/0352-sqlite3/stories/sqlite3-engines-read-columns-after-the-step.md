---
title: "node-sqlite and libsql report column names from before the step"
status: draft
updated: 2026-12-29
rfc: "0352-sqlite3"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The gem reads a statement's column names after its rows, so a schema change that `sqlite3_step` picks up is seen: `next_hash` calls `@stmt.step`, then `@stmt.columns` (`vendor/sqlite3/v2.9.4/lib/sqlite3/resultset.rb:85-89`). Active Record does the same: `stmt.to_a`, then `stmt.columns` and `stmt.types` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/sqlite3/database_statements.rb:115`, `:123`).

Three engines keep the list from before the step:

- `packages/sqlite3/lib/engine/node-sqlite.ts:109`: `const columns = stmt.columns()` at prepare.
- `packages/sqlite3/lib/engine/libsql.ts:108-109`: `_columns ??= stmt.columns()`, first filled by the `columnCount` call that precedes the read.
- `packages/sqlite3/lib/engine/bun-sqlite.ts:117`: `stmt.columnNames` at prepare. Read from the code, not run.

Measured on `node-sqlite` and `libsql`: read `SELECT * FROM t` once, have another connection run `ALTER TABLE t ADD COLUMN b DEFAULT 2`, then `prepare`, `columnCount`, `toA`, `columns`. Both return columns `["a"]` with the row `[1,2]`. The call after that is correct. `better-sqlite3` returns `["a","b"]` since trails#11995.

## Converged shape

`columnCount`, `columnName` and `columnDecltype` answer from the compiled statement as it stands after the last step, as `sqlite3_column_name` does. The cached list is dropped once the statement has stepped, and read again on the next request. `better-sqlite3.ts` does this in `poolVerify` and in the `iterate` arm of `step`.

## Acceptance criteria

- On `node-sqlite` and `libsql`, the sequence above returns `["a","b"]` with `[1,2]` on the first read after the change, and `types` matches.
- `db.resultsAsHash = true` with `execute` keys the first row by the new names on both engines, after `RENAME COLUMN` and after `ADD COLUMN`.
- `bun-sqlite` is checked for the same shape and fixed if it has it.
- Each engine still reads the driver's column list at most once before the step and once after it.
- Each new test fails on the engine as it is today.
