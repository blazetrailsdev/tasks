---
title: "MigrationContext rollback for a connectsTo class runs on the primary connection"
status: closed
updated: 2026-12-28
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: [activerecord]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: "2026-12-28T14:18:44Z"
assignee: "0469-active-record-silent-wrong-answers-691b"
blocked-by: null
closed-reason: "FALSIFIED: Rails does not run a rollback on an abstract class's own database either. MigrationContext#connection, Migrator#connection and Migration#connection all read DatabaseTasks.migration_connection, which is ActiveRecord::Base.lease_connection (v8.1.4.1 activerecord/lib/active_record/migration.rb:1041-1043,1369-1371,1498-1500 and tasks/database_tasks.rb:545-551). A second database is reached through DatabaseTasks.with_temporary_pool, as trails does."
---

Surfaced by trailmap#90 (`test/controllers/probes-controller.test.ts`, hub head check).

Calling `MigrationContext#rollback` for `db/hub-migrate` in-process, with `Hub` (a `connectsTo` Postgres abstract class) connected, ran against the primary SQLite connection instead of Hub's. trailmap's test works around it by deleting and re-inserting the `schema_migrations` row.

Expected (Rails): a MigrationContext built from `Hub.connection_pool.migration_context` migrates/rolls back on Hub's connection. Reproduce in activerecord before fixing; the repro was not reduced in trailmap.
