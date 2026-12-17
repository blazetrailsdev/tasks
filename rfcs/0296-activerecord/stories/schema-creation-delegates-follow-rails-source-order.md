---
title: "SchemaCreation's delegated members follow Rails source order, and CI checks it"
status: draft
updated: 2026-12-17
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

After `pnpm parity:api` builds the method-order manifest, `pnpm exec eslint packages/activerecord/lib` reports one file:

    packages/activerecord/lib/connection-adapters/abstract/schema-creation.ts
      70:3  error  Members are not in Rails source order (12 mismatch(es)). Expected first mismatch: `typeToSql` should precede `lookupCastType`  blazetrails/rails-file-structure-method-order

Rails orders these members by its `delegate` list, `vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_creation.rb:16-21`: `quote_column_name`, `quote_table_name`, `quote_default_expression`, `type_to_sql`, `options_include_default?`, `supports_indexes_in_create?`, `use_foreign_keys?`, `quoted_columns_for_index`, `supports_partial_index?`, `supports_check_constraints?`, `supports_index_include?`, `supports_exclusion_constraints?`, `supports_unique_constraints?`, `supports_nulls_not_distinct?`, `lookup_cast_type`.

In trails `lookupCastType` (`schema-creation.ts:70`) sits fourth, ahead of `typeToSql` (`:75`), where Rails has it last.

`eslint.config.mjs` (the `rails-file-structure-method-order` block) enrolls this file, but CI does not see the error: the `method-order` gate in `.github/workflows/ci.yml:2320` lints only `packages/arel/lib` and `packages/activemodel/lib`, and the Lint job runs without the manifest. Seen on trails#11529, which does not touch the file.

Converged shape: the delegated members of `SchemaCreation` in the order of Rails' `delegate` list, with `lookupCastType` after `supportsNullsNotDistinct`.

## Acceptance criteria

- [ ] The delegated members of `SchemaCreation` follow `schema_creation.rb:16-21`, `lookupCastType` last.
- [ ] With the manifest built by `pnpm parity:api`, `pnpm exec eslint packages/activerecord/lib` reports no `rails-file-structure-method-order` error.
- [ ] The CI `method-order` gate also lints the activerecord files the rule enrolls, so the order cannot drift again.
