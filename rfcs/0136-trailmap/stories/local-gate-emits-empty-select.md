---
title: 'pnpm gate fails locally with SELECT FROM "stories" (empty projection)'
status: done
updated: 2026-12-03
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trailmap#236
claim: "2026-12-03T15:41:33Z"
assignee: "browser-runtime-drop-isolation-source-only-allowlist"
blocked-by: null
closed-reason: null
---

## Context

`pnpm gate` (scripts/equivalence.ts) aborts locally with
`SQLite3::SQLException: near "FROM": syntax error`, sql `SELECT FROM "stories"`.
It reproduces identically on main with @blazetrails/\* 0.1.0-alpha0.3 and on
alpha0.4 (found while bumping in trailmap#226), so it is not a bump regression.
CI's `gate` job passes, so it depends on the local tasks DB / environment.
Raised from activerecord `lib/connection-adapters/sqlite3/database-statements.ts:210`
(performQuery); the Arel SelectStatement was compiled with no projections.

Expected shape: a relation with no explicit select compiles to
`SELECT "stories".* FROM "stories"`. Never an empty projection list.

Open question: is it a framework defect (the Arel visitor emits an empty
projection when a model's column list comes back empty) or trailmap's (the
local DB is missing a table or schema)? If it is the framework, re-file it
against activerecord-surfaced-deviations with a failing test.

## Acceptance criteria

- The root cause is identified, with the call site in scripts/equivalence.ts
  or in the app that builds the empty select.
- `pnpm gate` runs locally against a worktree's tasks DB, or fails with a
  clear setup error and not with invalid SQL.
- If trails emits invalid SQL for an empty column list, a trails story with a
  failing test exists and is linked from this one.
