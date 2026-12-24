---
title: "stats-sync-test-database-per-vitest-worker"
status: done
updated: 2026-12-24
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trailmap#289
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`gate` on trailmap#287 failed once with `SqliteError: database is locked` in `test/serializers/story-json.test.ts`, 55ms into the file's first test although the connection's timeout is 5000ms. The same failure appeared locally once, on the first run in a new worktree.

`config/database.ts` `statsSyncDatabaseConfig()` falls back to `storage/stats_sync.sqlite3`, and `config/initializers/stats-sync-database.ts` connects `StatsSyncRecord` to it. That config is only in the `production` environment, so `TestDatabases.createAndLoadSchema` in `test/test-helper.ts` never renames it per worker: every vitest worker opens the one file, where the primary gets `storage/test.sqlite3_<n>`. A traced run shows two worker processes with the file open.

On a new file each connection's `PRAGMA journal_mode = wal` is a real switch, and concurrent switches can raise SQLITE_BUSY at once, without the busy timeout applying. Plain better-sqlite3, 3 processes per file, 12 files: 3 of 36 opens failed on new files, 0 of 36 on files already in WAL mode. CI always starts with a new file. The failing statement itself was not captured, so confirm it first.

`Hub` has the same shape and is already pointed at a worker copy in `test/test-helper.ts`. `hub-and-stats-connect-through-connects-to` may remove the need for this.

## Acceptance criteria

- In the test environment no two vitest workers open the same stats_sync database file.
- `test/global-setup.ts` removes the previous run's copies, as it does for `storage/test.sqlite3_*`.
- The suite passes from a checkout with no `storage/stats_sync.sqlite3`.
