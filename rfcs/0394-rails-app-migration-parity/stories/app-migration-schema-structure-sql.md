---
title: "Schema level: compare a structure.sql app by static SQL DDL parsing"
status: ready
updated: 2026-12-23
rfc: "0394-rails-app-migration-parity"
cluster: app-levels
packages: [app-parity]
deps: [app-migration-schema-level]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC 0263 `schema-compare` reports `db/structure.sql` as unsupported because the
trails side dumps only `db/schema.ts`
(`examples/electron-writebook/db/schema.ts`). `app-migration-schema-level`
compares `schema.rb` apps through `scripts/schema-compare/parse-schema-rb.ts`;
this story adds the `structure.sql` arm, reversing that 0263 non-goal (RFC Open
question 3).

## Acceptance criteria

- [ ] `structure.sql` is parsed statically (no database): `CREATE TABLE`,
      `CREATE [UNIQUE] INDEX`, `ALTER TABLE ... ADD CONSTRAINT ... FOREIGN KEY`
      and `CREATE EXTENSION`, in the PostgreSQL, MySQL and SQLite dump dialects
      `rails db:schema:dump` writes.
- [ ] Parsed tables feed the same comparison and `Verdict` classes as the
      `schema.rb` arm, against the port's `db/schema.ts`.
- [ ] A statement the parser does not understand (functions, triggers, views)
      is reported as an unresolved item, never dropped.
- [ ] Fixture tests cover one dump per dialect.
- [ ] Config: `levels.schema.structureSqlDialect` overrides the dialect read
      from `config/database.yml`.
