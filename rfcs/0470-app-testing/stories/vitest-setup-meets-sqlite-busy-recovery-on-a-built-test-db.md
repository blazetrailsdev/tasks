---
title: "Vitest file setup meets SQLITE_BUSY_RECOVERY on an already built test database"
status: blocked
updated: 2027-01-01
rfc: "0470-app-testing"
cluster: null
packages: []
deps:
  - bump-trailmap-to-the-release-with-trails-12023
deps-rfc: []
est-loc: null
priority: null
pr: trails#12111
claim: "2026-12-31T10:59:50Z"
assignee: "assertion-messages-await-an-async-inspect"
blocked-by: "trails side is done: trails#12111 is merged and released in 0.1.0-alpha0.22. trailmap main still pins 0.1.0-alpha0.19. Waits for bump-trailmap-to-the-release-with-trails-12023 (RFC 0136) to move trailmap to 0.1.0-alpha0.22 or later (alpha0.21 lacks the fix); trailmap's test job must then pass setup without SQLITE_BUSY / SQLITE_BUSY_RECOVERY"
closed-reason: null
---

## Context

trailmap's CI `test` job fails now and then because one or two test files die in setup, before any of their tests run:

```text
FAIL  test/controllers/releases-controller.test.ts
ActiveRecord::StatementInvalid: SqliteError: database is locked
  Database.prepare
  Object.totalChanges      @blazetrails/sqlite3 lib/engine/better-sqlite3.ts:218
  SQLite3Adapter.performQuery   activerecord lib/connection-adapters/sqlite3/database-statements.ts:214
Serialized Error: { code: 'SQLITE_BUSY_RECOVERY' }
```

Seen twice, with the same stack:

- `main`, 2026-12-27, alpha0.19-rc, run 52052348362: `test/config/database.test.ts`.
- trailmap#306, 2026-12-28, alpha0.19, run 52220292360: `releases-controller.test.ts` (`SQLITE_BUSY_RECOVERY`) and `deploys-helper.test.ts` (`SQLITE_BUSY`). Only markdown had changed since the previous, green commit.

The stack is cut at ten frames, so neither log says which database was locked. The candidates are the files `test/test-helper.ts` opens: the shared `storage/test.sqlite3` that every file's `test-help` checks through `maintainTestSchemaBang`, the worker's own `storage/test.sqlite3_<n>`, and `storage/stats_sync.sqlite3_<n>`.

Related, but not the same: `maintain-test-schema-still-races-parallel-workers-on-a-fresh-db` needs a missing database. Here `test/global-setup.ts` had already built it.

Ruled out: plain open and close churn on one WAL file. Four processes that opened, queried and closed one better-sqlite3 13.0.3 database (`timeout: 5000`) made about 48,000 opens in 8 s with no lock error, on the dev box.

## Acceptance criteria

- The database and the statement that meet the lock are identified, from a log or a reproduction.
- The fix is made in the package that owns the cause (trails, if any app would hit it), with a test there.
- trailmap's `test` job no longer fails a file's setup with `SQLITE_BUSY` or `SQLITE_BUSY_RECOVERY`.
