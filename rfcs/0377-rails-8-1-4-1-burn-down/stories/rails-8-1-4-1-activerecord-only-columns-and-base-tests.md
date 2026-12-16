---
title: "rails-8-1-4-1-activerecord-only-columns-and-base-tests"
status: in-progress
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11497
claim: "2026-12-16T14:57:32Z"
assignee: "mapper-ports-deprecated-positional-options-hash"
blocked-by: null
closed-reason: null
---

## Context

Rails 8.1 added `ModelSchema.only_columns` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/model_schema.rb`, `only_columns` / `only_columns=`), the inverse of `ignored_columns`. trails has no `onlyColumns` (`packages/activerecord/lib/model-schema.ts`), and no `OnlyColumnsDeveloper` model
(`vendor/rails/v8.1.4.1/activerecord/test/models/developer.rb:384-388`).

Three upstream-added `base_test.rb` tests wait on it and were recorded as not ported by `rails-8-1-4-1-activerecord-core-and-attributes`:

- `BasicsTest > permitted columns have attribute methods` (`base_test.rb:1836-1850`)
- `BasicsTest > not permitted columns have not attribute methods` (`:1852-1859`)
- `BasicsTest > only columns are enumerated in SELECT` (`:1899-1907`)

Also not ported from that story, each waiting on something else:

- `BasicsTest > no anonymous modules` (`base_test.rb:119-121`): `rbModAncestors(Photo)` yields 37 plain-object modules with no Ruby name (`rbModName` is null), e.g. the persistence error helpers. Each mixin module needs a class path.
- `BasicsTest > column types on queries on sqlite` (`base_test.rb:1692-1700`): the SQLite adapter's `exec_query` result carries no `column_types`; 8.1 builds them from `stmt.types` (`connection_adapters/sqlite3/database_statements.rb:123`).
- `AttributeMethodsTest > #define_attribute_methods doesn't connect to the database when schema cache is present` (`attribute_methods_test.rb:1173-1196`): needs a `with_temporary_connection_pool` test helper.

## Acceptance criteria

- [ ] `onlyColumns` / `setOnlyColumns` ported with Rails' column filtering; `OnlyColumnsDeveloper` added to `test/models/developer.ts`.
- [ ] The six tests above ported into `base.test.ts` / `attribute-methods.test.ts` with Rails names, or each filed separately if one proves larger.
