---
title: "generated-app-gives-each-vitest-worker-its-own-test-database"
status: in-progress
updated: 2026-12-30
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12089
claim: "2026-12-30T20:50:22Z"
assignee: "assertion-default-messages-evaluate-on-the-passing-path"
blocked-by: null
closed-reason: null
---

## Context

trails#11437 set `fileParallelism: false` in the generated `vite.config.ts` (`packages/trailties/lib/generators/trails/app/templates/vite.config.ts.tt`). Vitest workers shared one test database and raced on it: `SQLite3::BusyException: database is locked`. A generated app's test files are now always serial.

Rails stays in one process up to 50 tests, then forks (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/testing/parallelize_executor.rb:56-58`; the generated helper calls `parallelize(workers: :number_of_processors)`, `vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/test/test_helper.rb.tt:9`). Each fork gets its own database from `TestDatabases.create_and_load_schema(i, env_name:)` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/test_databases.rb:13-17,23-32`).

`TestDatabases.createAndLoadSchema` is ported (`packages/activerecord/lib/test-databases.ts:8`) and included into `TestCase` (`packages/trailties/lib/test-help.ts`, the `active_support_test_case` hook), but nothing calls it.

The fork hooks stay unported: Vitest owns the workers (`docs/ruby-ts-conventions.md`, the `test_case.rb` group). That rules out `parallelize`, not a database per worker.

Two differences from Rails to check while there: the port names the database `<database>-<i>` where Rails writes `<database>_<i>` (`test_databases.rb:27`), and it has no `database_tasks?` guard (`:29`) or `include_hidden: true` (`:26`).

Related: `maintain-test-schema-still-races-parallel-workers-on-a-fresh-db` is the same race seen from `maintain-test-schema.ts`. A database per worker should settle both.

## Acceptance criteria

- Each Vitest worker of a generated app calls `TestDatabases.createAndLoadSchema` with its worker number before its tests run, and connects only to its own databases, in a multi-database app too.
- `fileParallelism: false` is removed from the generated `vite.config.ts`, and the "Running Tests in Parallel" section of `packages/website/docs/guides/testing.md` is updated.
- `after schema is loaded test run on the correct connections` (`packages/trailties/test/application/rake/multi-dbs.test.ts`) passes repeatedly with ten more test files added to its app, the setup that reproduced the race for trails#11437, with no busy timeout configured.
