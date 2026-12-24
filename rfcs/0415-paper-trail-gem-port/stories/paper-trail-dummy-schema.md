---
title: "paper-trail: dummy app database, migration and test setup"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-setup
packages: ["paper-trail"]
deps: ["paper-trail-package-setup"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:06Z"
assignee: "paper-trail-dummy-schema"
blocked-by: null
---

## Context

The gem's tests use their own tables, which is allowed for a ported gem (RFC § Design
8). Precedents: `packages/devise-security/test/dummy/config/database.ts` and
`packages/devise-security/test/orm/active-record.ts`.

The migration creates the json and jsonb tables, and `postgres_users`, on PostgreSQL
only (`:70`, `:146`). Several tables exist to be odd on purpose (`legacy_widgets` has a
column named `version`; one version table has no `object` column), so names and types
must match exactly.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `spec/dummy_app/db/migrate/20110208155312_set_up_test_tables.rb` (423 lines)
- `spec/support/paper_trail_spec_migrator.rb` (77 lines)
- `spec/spec_helper.rb` (90 lines)
- `spec/dummy_app/config/**`

## Acceptance criteria

- [ ] The migration is ported table by table, with upstream names, types, defaults and indexes, and runs through `MigrationContext`.
- [ ] The PostgreSQL-only tables are created only there.
- [ ] Each test worker has its own database on SQLite, PostgreSQL and MariaDB, and each test is rolled back.
- [ ] A test checks that every table in the upstream migration exists with the same columns.
