---
title: "devise-trails-app-has-no-bin-trails-or-rakefile"
status: in-progress
updated: 2026-12-14
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11430
claim: "2026-12-14T14:31:24Z"
assignee: "controller-testing-ports-the-gems-remaining-suites"
blocked-by: null
closed-reason: null
---

## Context

devise's `rails_app` ships `bin/rails` and a `Rakefile`
(`vendor/devise/v5.0.4/test/rails_app/bin/rails`, `vendor/devise/v5.0.4/test/rails_app/Rakefile`).
`packages/devise/test/trails-app/` has neither, so `Migration.loadSchemaBang`
(`packages/activerecord/lib/migration.ts:1346-1353`; `vendor/rails/v8.1.4.1/activerecord/lib/active_record/migration.rb:776-783`)
runs a `bin/trails db:test:prepare` that does not exist, and the failed `system` is silent.
`test-app/db/schema.ts` is never loaded by it. Nothing fails today, because upstream's `database.yml` names no
`migrations_paths`, so the pending check reads the default `["db/migrate"]` (`migration.rb:1428`) and finds none.

A trial `bin/trails` (copied from `packages/trailties/test/fixtures/boot-app/bin/trails`) showed three things missing:

- There is no `Rakefile`: `No Rakefile found`.
- `config/database.ts` reads `Base.configurations()`'s `arunit` entry, which only vitest's setup files write, so the
  file cannot load in the child process. The child must also reach the parent's per-worker database
  (`AR_TEST_WORKER_DB`, `VITEST_POOL_ID`, the PG / MySQL slot).
- The app is TypeScript source with `.js` specifiers, which plain node does not resolve.

## Acceptance criteria

- `packages/devise/test/trails-app/` has `bin/trails` and a `Rakefile`, and `bin/trails db:test:prepare` run in it loads `db/schema.ts` into the worker's test database on SQLite, PostgreSQL and MariaDB.
- With `migrationsPaths` set temporarily in `config/database.ts`, `pnpm vitest run packages/devise/test/controllers/sessions-controller.test.ts` reports no pending migration.
