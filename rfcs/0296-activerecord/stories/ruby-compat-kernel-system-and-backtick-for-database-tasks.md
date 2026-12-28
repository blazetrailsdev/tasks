---
title: "ruby-compat ports Kernel#` for SQLiteDatabaseTasks#structure_load"
status: draft
updated: 2026-12-07
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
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
