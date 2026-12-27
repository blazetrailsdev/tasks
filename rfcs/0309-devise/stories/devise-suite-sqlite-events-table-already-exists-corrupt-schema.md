---
title: "devise-suite-sqlite-events-table-already-exists-corrupt-schema"
status: draft
updated: 2026-12-24
rfc: "0309-devise"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Seen twice. First on trails PR 11778 (a zeitwerk test-only diff), job "Active Record SQLite Tests (2)",
<https://github.com/blazetrailsdev/trails/actions/runs/51479430590/job/159088586079> (attempt 1).
The same shard passed on `main` at e26a02cb74.

`packages/devise/test/delegator.trails.test.ts` failed as a suite, before any of its tests ran:

```text
ActiveRecord::StatementInvalid: SqliteError: malformed database schema (events) - table "events" already exists
  Object.totalChanges packages/sqlite3/lib/engine/better-sqlite3.ts:218
  SQLite3Adapter.performQuery packages/activerecord/lib/connection-adapters/sqlite3/database-statements.ts:214
Serialized Error: { code: 'SQLITE_CORRUPT' }
```

The same error then came back as hundreds of unhandled rejections (266 errors in all), and the
worker died: `Worker exited unexpectedly with signal SIGABRT`. All 2369 tests that ran passed.

SQLite reports this when it parses `sqlite_master` and finds the table twice, so the database file
held two `events` rows or was read in an inconsistent state. `events` is a canonical-schema table
(`packages/activerecord/test/support/canonical-schema.ts:876`); the devise app does not define it.
The devise setup (`packages/devise/test/test-helper.ts`) switches connections and creates its own
database at import. The cause is unknown: neither which database file was affected nor what wrote to
it has been established, and no local reproduction has been tried.

Second sighting, 2026-12-26, on trails PR 11871 (an example app and two rethrow lines in
`packages/actionview`), job "Active Record SQLite Tests (1)",
<https://github.com/blazetrailsdev/trails/actions/runs/51874853741/job/160380927833> (attempt 1).
The errors originated in `packages/pagy/test/pagy/classes/calendar/calendar.test.ts`, with the same
message, `SQLITE_CORRUPT` code, `Object.totalChanges` frame and SIGABRT: 71 errors, and all 2159
tests that ran passed. So the cause is not specific to the devise setup. The file passed in one
local run on the same commit (e46e6c77f1), 7 of 7.

Third sighting, 2026-12-27, on trails PR 11925 (`jwt` and the `omniauth-google-oauth2` port), job
"Active Record SQLite Tests (2)",
<https://github.com/blazetrailsdev/trails/actions/runs/52059796952/job/160970397114> (attempt 1).
`packages/geared-pagination/test/order.test.ts` failed as a suite with the same message, code and
`Object.totalChanges` frame: 89 unhandled errors, and all 1511 tests that ran passed.

## Acceptance criteria

- The database file that was corrupt, and what wrote to it, are identified and stated in the PR body.
- The unhandled-rejection loop and the SIGABRT are explained: same cause, or a second bug.
- The cause is fixed so the failure cannot recur, with no skip, retry or longer timeout.
