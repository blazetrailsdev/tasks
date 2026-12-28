---
title: "A relation over a table with no columns compiles SELECT FROM, not SELECT table.*"
status: in-progress
updated: 2026-12-28
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11988
claim: "2026-12-28T14:18:44Z"
assignee: "0469-active-record-silent-wrong-answers-691b"
blocked-by: null
closed-reason: null
---

## Context

Found by trailmap's local `pnpm gate` (story local-gate-emits-empty-select). A model whose table does not exist in the connected database reports no columns, and a plain relation over it (`Story.where(...)`, no explicit select) compiles to `SELECT FROM "stories"`, an SQL syntax error raised from `lib/connection-adapters/sqlite3/database-statements.ts` (performQuery). Rails builds the projection as `"stories".*` (`Relation#build_select` → `arel.project(table[Arel.star])` when `select_values` is empty), so it never reads the column list for it, and a missing table surfaces as `no such table: stories`.

## Acceptance criteria

- A failing test in activerecord: a model over a table that does not exist, queried with no select, raises `StatementInvalid` naming `no such table`, and the SQL is `SELECT "stories".* FROM "stories"`.
- The relation's default projection is `table[*]`, whatever the column list holds.
