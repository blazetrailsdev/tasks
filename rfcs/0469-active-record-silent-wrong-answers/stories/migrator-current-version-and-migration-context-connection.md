---
title: "Migrator.current_version and MigrationContext#connection are ported"
status: in-progress
updated: 2026-12-28
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#11988
claim: "2026-12-28T14:18:44Z"
assignee: "0469-active-record-silent-wrong-answers-691b"
blocked-by: null
closed-reason: null
---

## Context

Found by the per-owner status shipped in trails#11924. `parity:api` totals show neither, because `Migrator` and `MigrationContext` share both names with other owners in `migration.rb`.

Rails, `vendor/rails/v8.1.4.1/activerecord/lib/active_record/migration.rb`:

- `Migrator.current_version` (`:1419-1425`, class method) builds a `SchemaMigration` and an `InternalMetadata` on `DatabaseTasks.migration_connection_pool` and returns `MigrationContext.new(migrations_paths, schema_migration, internal_metadata).current_version`.
- `MigrationContext#connection` (`:1369-1371`, private) returns `DatabaseTasks.migration_connection`.

`packages/activerecord/lib/migration.ts`: `Migrator` (`:1769`) has the static `migrationsPaths` and only an instance `currentVersion` (`:1964`). `MigrationContext` (`:1531`) has `connectionPool()` and no `connection`. `Migrator` already has a `connection` getter (`:1877`) that returns `DatabaseTasks.migrationConnection()`.

The closed story `retire-dead-runmigrate-and-migration-context-connection` left the `MigrationContext#connection` half to another story, and the reader is still absent.

## Acceptance criteria

- [ ] `Migrator` has a static async `currentVersion()` with Rails' body: the pool, the two collaborators, then `new MigrationContext(this.migrationsPaths, ...).currentVersion()`.
- [ ] `MigrationContext` has `connection`, in the shape `Migrator` uses, returning `DatabaseTasks.migrationConnection()`.
- [ ] A test covers `Migrator.currentVersion()` with no version recorded and after a migration has run.
- [ ] Neither owner appears in `unportedOwners` for the file in the `parity:api` JSON.
