---
title: "foreign-key-definition-is-a-struct"
status: in-progress
updated: 2026-12-15
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11471
claim: "2026-12-15T16:22:18Z"
assignee: "collection-proxy-insert-upsert-reset-and-unpersisted-deprecation"
blocked-by: null
closed-reason: null
---

## Context

Rails' `ForeignKeyDefinition` is `Struct.new(:from_table, :to_table, :options)`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_definitions.rb:127`), so it answers Struct `==`.
trails' `ForeignKeyDefinition` (`packages/activerecord/lib/connection-adapters/abstract/schema-definitions.ts`) is a plain class, so
`SQLite3::SchemaStatements#remove_foreign_key`'s `foreign_keys.delete(fkey)` (`sqlite3/schema_statements.rb:73`) is written in
`packages/activerecord/lib/connection-adapters/sqlite3/schema-statements.ts` as an inline member-by-member `rbEqual` filter.

## Acceptance criteria

- [ ] `ForeignKeyDefinition` extends ruby-compat's `Struct.new("fromTable", "toTable", "options")`.
- [ ] `removeForeignKey` reads `foreignKeys.filter((fk) => !rbEqual(fk, fkey))`, as `Array#delete` does.
