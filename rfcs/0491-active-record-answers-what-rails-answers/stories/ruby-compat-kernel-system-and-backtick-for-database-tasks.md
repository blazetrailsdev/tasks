---
title: "ruby-compat ports Kernel#` for SQLiteDatabaseTasks#structure_load"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: schema-and-migrations
packages: ["activerecord", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

`SQLiteDatabaseTasks#structure_load`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/tasks/sqlite_database_tasks.rb:53-56`) is

```ruby
flags = extra_flags.join(" ") if extra_flags
`sqlite3 #{flags} #{db_config.database} < "#{filename}"`
```

The port (`packages/activerecord/lib/tasks/sqlite-database-tasks.ts:85-92`) splits `flags` on whitespace
itself and calls `getChildProcessAsync().spawnSync("sqlite3", args, { in: filename })` with no shell.

## Converged so far

Checked against trails `b93373ccb0` on 2026-12-01.

- ruby-compat ports ``Kernel#` `` as `rbFBackquote` (`packages/ruby-compat/lib/kernel-system.ts:99`), with `packages/ruby-compat/test/kernel-backquote.trails.test.ts`.

## Acceptance criteria

- [ ] `SQLiteDatabaseTasks#structureLoad` builds Rails' command string and runs it through `rbFBackquote`, with no flag splitting or `spawnSync` of its own (`packages/activerecord/lib/tasks/sqlite-database-tasks.ts:91` still calls `childProcess.spawnSync`).
- [ ] The SQLite structure-load tests stay green.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

`structureLoad` still calls `childProcess.spawnSync` (`sqlite-database-tasks.ts:90`). `rbFBackquote` exists, so only that call is left.
