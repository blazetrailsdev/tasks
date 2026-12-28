---
title: "sqlite-database-tasks-import-an-optional-peer"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11991
claim: "2026-12-28T19:18:24Z"
assignee: "sqlite-database-tasks-import-an-optional-peer"
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord/lib/tasks/sqlite-database-tasks.ts:17` has a top-level
`import { ReadOnlyException } from "@blazetrails/sqlite3"`, and
`packages/activerecord/lib/tasks/database-tasks.ts:40` imports that file
unconditionally. `@blazetrails/sqlite3` is an optional peer
(`packages/activerecord/package.json:92`), so an app that does not install it
cannot load the tasks.

A `trails new --database=postgresql` app, installed from packed tarballs, dies
on every `bin/trails` command:

    NoMethodError: undefined method 'activeStorage' for an instance of Configuration

The real error is hidden: `import("@blazetrails/activestorage/engine")` fails
with `Cannot find package '@blazetrails/sqlite3' imported from
.../activerecord/dist/tasks/sqlite-database-tasks.js`, and
`packages/trailties/lib/all.ts` rescues the `LoadError`, so the engine is
skipped and `config/environments/development.ts` then reads
`config.activeStorage`. Adding `@blazetrails/sqlite3` to the app fixes it.

Rails' `vendor/rails/v8.1.4.1/activerecord/lib/active_record/tasks/sqlite_database_tasks.rb`
requires no driver.

Related: `app-generator-omits-blazetrails-pg-optional-peer` is the missing
`@blazetrails/pg` in the same generated app.

## Acceptance criteria

- [ ] Importing `packages/activerecord/lib/tasks/database-tasks.ts` works with `@blazetrails/sqlite3` not installed, held by a test that fails before the fix.
- [ ] The `ReadOnlyException` arm in `sqlite-database-tasks.ts` still behaves the same on SQLite.
- [ ] A `trails new --database=postgresql` app without `@blazetrails/sqlite3` loads the Active Storage, Action Mailbox and Action Text engines.
