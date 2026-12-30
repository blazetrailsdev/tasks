---
title: "app-parity-schema-level-applies-app-inflections"
status: done
updated: 2026-12-30
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12087
claim: "2026-12-30T21:19:40Z"
assignee: "app-parity-schema-level-applies-app-inflections"
blocked-by: null
closed-reason: null
---

## Context

`compareDump` in `packages/app-parity/lib/schema.ts` (line 474) expands `references` and foreign keys with
the default rules of `@blazetrails/activesupport`. Rails uses the app's: the table of a reference is
`Base.pluralize_table_names ? name.to_s.pluralize : name`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_definitions.rb:302`),
and a foreign key's default column comes from `singularize`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_statements.rb`,
`foreign_key_column_for`). With `inflect.irregular "cactus", "cacti"`, a
`t.references :cactus, foreign_key: true` against a port that names `cacti` is a mismatch.

`readInflections` in `packages/app-parity/lib/app-compare.ts` reads the app's rules, and `main` passes
them to `compareModels` but not to `compareSchema`.

## Acceptance criteria

- The `schema` level expands `references` and foreign keys with the rules of
  `config/initializers/inflections.rb`.
- `packages/app-parity/test/cli.test.ts` covers it and fails without the change.
