---
title: "sqlite3: changes and total_changes answer without preparing SQL, so a locked database cannot fail them"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: connections
packages: ["sqlite3"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12156
claim: "2027-01-01T04:52:01Z"
assignee: "bin-jobs-check-exits-with-a-connection-open"
blocked-by: null
closed-reason: null
---

## Context

`Database#totalChanges` in trails runs SQL, where the gem calls C. `packages/sqlite3/lib/engine/better-sqlite3.ts:217` lazily prepares `SELECT total_changes() AS v` on the first call; `changes` (just above it) does the same, and so do `engine/bun-sqlite.ts:244`, `engine/libsql.ts:197`, `engine/node-sqlite.ts:237` and `engine/expo-sqlite.ts:195`. The gem's `total_changes` is `sqlite3_total_changes(ctx->db)` (`vendor/sqlite3/v2.7.3/ext/sqlite3/database.c:241`): no statement, so no lock.

`performQuery` calls it before the caller's query (`packages/activerecord/lib/connection-adapters/sqlite3/database-statements.ts:214`). Preparing a first statement reads the schema, so under another connection's exclusive lock it raises SQLITE_BUSY from the counter.

Seen in trailmap on 0.1.0-alpha0.16 (trailmap#288): three test files failed setup with `ActiveRecord::StatementInvalid: SqliteError: database is locked`, top frames `Database.prepare` <- `Object.totalChanges (better-sqlite3.ts:218)` <- `performQuery`, while other checks ran beside the suite. They passed when rerun. Which process held the lock, and the failing connection's busy timeout, were not established.

Probe with better-sqlite3 13.0.3, `timeout: 0`, another connection holding `BEGIN EXCLUSIVE`: preparing `SELECT total_changes()` on a fresh connection raises SQLITE_BUSY; a copy prepared before the lock was taken steps fine and answers 0. A plain `SELECT 1` on a fresh connection raises too, so this moves the error to the caller's own statement; it does not make a locked database readable.

## Acceptance criteria

- On a fresh connection to a database another connection holds exclusively, `totalChanges` and `changes` answer 0 instead of raising, as the gem's do.
- A query on that connection raises BusyException from its own prepare or step, not from the change counter.
- A test in `packages/sqlite3` covers it for each synchronous engine, or records why an engine cannot. The test holds the lock from a separate process: POSIX file locks belong to a process, so two SQLite builds in one process do not see each other's.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Nothing is done yet. Ran on a fresh connection while a separate process held `BEGIN EXCLUSIVE`: `totalChanges` and `changes` raise `database is locked` on both `better-sqlite3` and `node-sqlite`. `better-sqlite3` prepares its two statements lazily at `packages/sqlite3/lib/engine/better-sqlite3.ts:470-474`.

`libsql`, `bun-sqlite` and `expo-sqlite` also prepare SQL on the first call. They were read, not run.

`solid-queue-bin-jobs-child-exits-1-in-install-generator-test` (RFC 0061) waits for this story.
