---
title: "pending-migration-error-run-pending-migrations-action"
status: draft
updated: 2026-12-05
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: ["activerecord"]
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
