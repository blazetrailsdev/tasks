---
title: "activerecord: export PendingMigrationError and the other migration.rb errors from the package root"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: application-surface
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

`PendingMigrationError` (Rails: `ActiveRecord::PendingMigrationError`,
`vendor/rails/v8.0.2/activerecord/lib/active_record/migration.rb:147`) is
defined in `packages/activerecord/lib/migration.ts`, but the package root
`packages/activerecord/lib/index.ts` re-exports only some of the migration
errors at `:245` (`UnknownMigrationVersionError`, `ProtectedEnvironmentError`,
…). `@blazetrails/activerecord`'s `exports` map has only `"."`, so a consumer
cannot reach the class at all.

Surfaced building the tasks CLI's pending-migration guard (tasks
`ec873663e`, `src/migrator.ts` `checkPendingMigrations`). It wanted to raise
the Rails error and had to throw a bare `Error` instead.

## Acceptance criteria

- [ ] `ActiveRecord::PendingMigrationError` and the other public
      `migration.rb` error classes (`MigrationError`, `IrreversibleMigration`,
      `DuplicateMigrationVersionError`, `DuplicateMigrationNameError`,
      `UnknownMigrationVersionError`, `IllegalMigrationNameError`,
      `PendingMigrationError`, `ConcurrentMigrationError`,
      `NoEnvironmentInSchemaError`, `ProtectedEnvironmentError`,
      `EnvironmentMismatchError`, `EnvironmentStorageError`) are importable
      from `@blazetrails/activerecord`.

## Follow-up in the tasks repo

Not part of this story. Once tasks uses a release with these exports, its `checkPendingMigrations` (`src/migrator.ts`) can throw `PendingMigrationError` in place of a bare `Error`. Whoever closes this story files that as a tasks story.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`PendingMigrationError`, `MigrationError`, `DuplicateMigrationVersionError` and `ConcurrentMigrationError` are not exported. `IrreversibleMigration` is.
