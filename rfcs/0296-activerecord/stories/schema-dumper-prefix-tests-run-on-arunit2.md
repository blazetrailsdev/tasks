---
title: "activerecord: schema-dumper.test.ts runs its table name prefix tests on arunit2, as Rails does"
status: draft
updated: 2026-12-29
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Three tests in `packages/activerecord/test/cases/schema-dumper.test.ts` create and dump prefixed `cats` tables on the suite's primary database: "schema dump with table name prefix and suffix" (`:712`), "... regexp escape" (`:742`) and the table name prefix and ignoring tables test after them (`:771`). None of them switches connection.

Rails runs each against the second database, with `ActiveRecord::Base.establish_connection(:arunit2) unless in_memory_db?` at the start and `ActiveRecord::Base.establish_connection(:arunit)` in `ensure` (`vendor/rails/v8.1.4.1/activerecord/test/cases/schema_dumper_test.rb:526,554`, `:558,586`, `:591,620`). That keeps the migration's tables out of the database the rest of the suite uses.

Found while porting the `:arunit` restore in the "do not dump foreign keys when bypassed by config" test (`schema_dumper_test.rb:502`) for trails#11993.

## Acceptance criteria

- [ ] Each of the three tests calls `Base.establishConnection(":arunit2")` unless `inMemoryDb()`, and restores with `Base.establishConnection(":arunit")` in `finally`, at the same points as Rails.
- [ ] Test names and assertions are unchanged.
- [ ] The file passes on SQLite, in-memory SQLite, PostgreSQL and MariaDB.
