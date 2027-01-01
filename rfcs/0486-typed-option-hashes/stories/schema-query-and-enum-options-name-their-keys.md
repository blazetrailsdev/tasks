---
title: "columnExists, indexExists and the PostgreSQL enum methods name their options"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: other-packages
packages: ["activerecord"]
deps: ["form-field-helpers-type-their-options", "open-option-hash-count-cannot-rise"]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12171
claim: "2027-01-01T15:34:17Z"
assignee: "complete-rfc-486-in-one-pr-a47e"
blocked-by: null
closed-reason: null
---

## Context

Active Record's migration methods mostly have option types. These that an app calls do not:

- `Table#columnExists` and `Table#indexExists` (`packages/activerecord/lib/connection-adapters/abstract/schema-definitions.ts:1080,1091`), and the same two on `SchemaStatementsLike`;
- `Migration#createEnum` and `Migration#enableExtension` (`packages/activerecord/lib/migration.ts:654,638`);
- `renameTable` on `Migration` and each adapter.

From `vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/`:

- `column_exists?` reads the keys in `column_options_keys` and drops others. `index_exists?` passes its keys to `IndexDefinition#defined_for?` (both in `abstract/`).
- `create_enum` and `enable_extension` accept keyword arguments and read none (`postgresql_adapter.rb:488,556`). `rename_table` reads only `_uses_legacy_table_name`, which Rails' own compatibility layer passes.

`migration-option-types-accept-what-rails-accepts` (RFC "Active Record answers what Rails answers") widens option types that are too narrow. It does not cover these methods.

## Acceptance criteria

- `columnExists` takes the keys `column_options_keys` lists, from `ColumnOptions`. `indexExists` takes the keys `IndexDefinition#defined_for?` reads (`schema_definitions.rb:54`): `name`, `unique`, `valid`, `include`, `nulls_not_distinct` and `column`. They come from `RemoveIndexOptions` (`schema-definitions.ts:361`); `AddIndexOptions` has no `valid` or `column`. Neither type is a new copy.
- Both predicates ignore any other key, so both types are open or closed as RFC question 1 settles it. If closed, a misspelled key is rejected in the type test.
- `createEnum`, `enableExtension` and `renameTable` accept what they accept today. Ruby reads no key an app would pass, which is the second case the RFC gives for `PERMANENT`, so each takes `@openOptions options PERMANENT`.
- `packages/activerecord/dx-tests/migration-options.test-d.ts` covers both predicates: a valid call, and a wrong value rejected.
- No run-time change.
