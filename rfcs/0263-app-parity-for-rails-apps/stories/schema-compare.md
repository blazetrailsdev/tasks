---
title: "Compare db/schema.rb (or structure.sql) against the port's schema"
status: in-progress
updated: 2026-12-26
rfc: "0263-app-parity-for-rails-apps"
cluster: parity-surfaces
packages: [app-parity, activerecord, activerecord-cli]
deps: [app-parity-package]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11880
claim: "2026-12-26T04:45:22Z"
assignee: "schema-compare"
blocked-by: null
closed-reason: null
---

## Context

A port is only drop-in if it reads the same database. Nothing compares the Rails app's `db/schema.rb` with the trails app's schema.

## Acceptance criteria

- [ ] A `schema` surface parses `db/schema.rb` statically with Prism (`create_table`, `t.<type>`, `add_index`, `add_foreign_key`, `create_join_table`, `enable_extension`, `version:`). An app using `db/structure.sql` gets a one-line "schema surface unsupported (structure.sql)" result, not an error, until the `rails-app-migration-parity` RFC's `app-migration-schema-structure-sql` story replaces that result with a comparison.
- [ ] The trails side is `db/schema.ts`, the `Schema.define(...)` file `ar db:schema:dump` (`packages/activerecord-cli/lib/cli.ts`) writes, read with the existing `packages/activerecord-cli/lib/tsc-wrapper/schema-ts-parser.ts` (extend it for any field it drops, e.g. FKs). Both sides are declarative dumps, not live databases; no new dump format.
- [ ] Reports per table: missing/extra tables, columns, type, `null`, `default`, `limit`/`precision`/`scale`, indexes (columns, `unique`, `where`), foreign keys; and the schema `version`.
- [ ] Ordering differences are not mismatches.
- [ ] Writebook's schema diff is zero or each row has a filed story.
