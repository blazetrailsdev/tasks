---
title: "actiontext, lexxy and turbo dummy apps have no bin/trails or Rakefile"
status: draft
updated: 2026-12-14
rfc: "0292-actiontext"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails' actiontext dummy app ships `bin/rails` and a `Rakefile` (`vendor/rails/v8.1.4.1/actiontext/test/dummy/bin/rails`,
`vendor/rails/v8.1.4.1/actiontext/test/dummy/Rakefile`), so the `require "rails/test_help"` in its `test_helper.rb` can run
`bin/rails db:test:prepare` through `Migration.load_schema!`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/migration.rb:776-783`). lexxy's and turbo-rails' dummy apps have the
same two files.

The trails dummies (`packages/actiontext/test/dummy`, `packages/lexxy/test/dummy`, `packages/turbo/test/dummy`) have neither.
trails#11430 fixed the same gap in devise. What is left in these three:

- `test-helper.ts` in each calls `DatabaseTasks.purge`, then runs the migrations by hand, for every test file.
- `actiontext/test/test-helper.ts` and `lexxy/test/test-helper.ts` call `Migration.maintainTestSchemaBang()` directly, not
  through `@blazetrails/trailties/test-help`. Where the schema is out of date, it runs a `bin/trails` that does not exist, and
  the failed `system` is silent.
- lexxy's dummy also has no `db/schema.ts` (upstream's is under `vendor/lexxy/v0.9.24/test/dummy/db/`).
- `config/database.ts` in each reads `Base.configurations()`'s `arunit` entry, which only vitest's setup files write, so a
  child process cannot load it. It also sets `schemaDump: false` on PostgreSQL and MySQL, which skips the schema load.

The shape to copy, from trails#11430: `packages/devise/test/trails-app/{bin/trails,Rakefile.ts,config/database.ts}`,
`arunitConfiguration` in `packages/activerecord/test/support/config.ts`, and `DatabaseTasks.create` in
`packages/devise/test/test-helper.ts`. App files must import the package under test by name, not by `lib/` path: outside
vitest those are two copies. In devise, creating the database instead of purging it per file took the suite from 7m55s to
4m34s locally.

## Acceptance criteria

- Each of the three dummy apps has `bin/trails` and a `Rakefile`, and `bin/trails db:test:prepare` run in it loads
  `db/schema.ts` into the worker's test database on SQLite, PostgreSQL and MariaDB.
- Each `test-helper.ts` gets its schema through `maintain_test_schema`, as `rails/test_help` does, without the per-file purge
  and hand-run migration.
- No `schemaDump: false` remains in the three `config/database.ts` files.
