---
title: "bun-sqlite-binds-whole-float-as-real"
status: in-progress
updated: 2026-11-29
rfc: "0252-bun-runtime-support"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 1
pr: trails#10909
claim: "2026-11-29T17:47:30Z"
assignee: "bun-sqlite-binds-whole-float-as-real"
blocked-by: null
closed-reason: null
---

## Context

The `bun-tests` CI job (trails#10897, run 46276588943, shard 1) fails under `bun --bun`, where `sqlite3` resolves the `bun-sqlite` engine (`packages/sqlite3/lib/engine/bun-sqlite.ts`):

- `packages/activerecord/test/cases/connection-adapters/sqlite3-adapter.integer-bind.trails.test.ts:50` "binds a whole-valued Float attribute as SQLITE_FLOAT": `typeof(?)` is `integer`, expected `real`.
- same file `:68` "binds a whole-valued Decimal attribute as SQLITE_FLOAT": same.

`bun:sqlite` binds a JS number with no fractional part as SQLITE_INTEGER. The gem's `bind_param` binds a Ruby Float with `sqlite3_bind_double` (`vendor/sqlite3/v2.7.3/ext/sqlite3/statement.c`), so a whole Float stays REAL. The better-sqlite3 and node-sqlite engines already preserve it.

## Acceptance criteria

- [ ] Remove the `it.skipIf(runtime() === "bun")` on the two `sqlite3-adapter.integer-bind.trails.test.ts` tests (added by trails#10897), and they pass under `bun --bun`.
- [ ] The bun-sqlite engine binds a Float / Decimal bind as SQLITE_FLOAT even when whole-valued (and keeps `-0`'s sign), as the other engines do.
- [ ] Both tests pass in the `bun-tests` activerecord shard.
