---
title: "Schema level: compare a structure.sql app by static SQL DDL parsing"
status: in-progress
updated: 2026-12-30
rfc: "0394-rails-app-migration-parity"
cluster: app-levels
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 450
priority: null
pr: trails#12075
claim: "2026-12-30T16:48:36Z"
assignee: "the-listed-package-readmes-type-check"
blocked-by: null
closed-reason: null
---

## Context

The `schema` level reports `db/structure.sql` as `schema surface unsupported (structure.sql)`
(`compareSchema`, `packages/app-parity/lib/schema.ts:488`), because the trails side dumps only
`db/schema.ts` (`examples/electron-writebook/db/schema.ts`). `schema.rb` apps are compared there, by the
code that shipped in trails#11904; this story adds the `structure.sql` arm, reversing the RFC 0263
non-goal (RFC Open question 3). What is left of `app-migration-schema-level` is a clean-up of
`scripts/schema-compare`, which this story does not need.

`readiness-takes-columns-from-structure-sql` (the `app-parity-on-large-apps` RFC) uses the parsed tables
too, so the parser is a function of its own, not part of the comparison.

## Acceptance criteria

- [ ] `structure.sql` is parsed statically (no database): `CREATE TABLE`,
      `CREATE [UNIQUE] INDEX`, `ALTER TABLE ... ADD CONSTRAINT ... FOREIGN KEY`
      and `CREATE EXTENSION`, in the PostgreSQL, MySQL and SQLite dump dialects
      `rails db:schema:dump` writes.
- [ ] Parsed tables feed the same comparison as the
      `schema.rb` arm, against the port's `db/schema.ts`.
- [ ] A statement the parser does not understand (functions, triggers, views)
      is reported as an unresolved item, never dropped.
- [ ] Fixture tests cover one dump per dialect.
- [ ] Config: `levels.schema.structureSqlDialect` overrides the dialect read
      from `config/database.yml`.
