---
title: "pending-migration-error-run-pending-migrations-action"
status: in-progress
updated: 2026-12-21
rfc: "0396-package-parity-true-up"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11692
claim: "2026-12-21T22:49:35Z"
assignee: "mysql2-gem-port-on-npm-mysql2-3-26"
blocked-by: null
closed-reason: null
---

## Context

`ActiveRecord::PendingMigrationError` includes `ActiveSupport::ActionableError`
and declares `action "Run pending migrations"` running
`DatabaseTasks.migrate_all` then `dump_all` when `dump_schema_after_migration`
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/migration.rb:147-156`).
trails' `PendingMigrationError` (`packages/activerecord/lib/migration.ts:167`)
has no action, so `POST /trails/actions` (ActionableExceptions,
`packages/actionpack/lib/action-dispatch/middleware/actionable-exceptions.ts`)
cannot run pending migrations from the error page.

Two railties tests are parked on this story in
`packages/trailties/test/application/configuration.test.ts`:
"renders an exception on pending migration" and "… for multiple DBs"
(`vendor/rails/v8.0.5.2/railties/test/application/configuration_test.rb:162-260`).

## Acceptance criteria

- [ ] `PendingMigrationError` includes `ActionableError` with the
      "Run pending migrations" action, body as `migration.rb:150-156`
- [ ] Both parked configuration tests are un-skipped and pass
