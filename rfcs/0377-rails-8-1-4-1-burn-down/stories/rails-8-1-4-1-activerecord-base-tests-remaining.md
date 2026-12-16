---
title: "rails-8-1-4-1-activerecord-base-tests-remaining"
status: draft
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Split from `rails-8-1-4-1-activerecord-only-columns-and-base-tests`, which ported
`only_columns` and its three `base_test.rb` tests. Three tests remain, each waiting
on something else:

- `BasicsTest > no anonymous modules` (`vendor/rails/v8.1.4.1/activerecord/test/cases/base_test.rb:119-121`):
  `rbModAncestors(Photo)` yields plain-object modules with no Ruby name (`rbModName` is null),
  e.g. the persistence error helpers. Each mixin module needs a class path.
- `BasicsTest > column types on queries on sqlite` (`base_test.rb:1692-1700`): the SQLite
  adapter's `exec_query` result carries no `column_types`; 8.1 builds them from `stmt.types`
  (`connection_adapters/sqlite3/database_statements.rb:123`).
- `AttributeMethodsTest > #define_attribute_methods doesn't connect to the database when schema cache is present`
  (`attribute_methods_test.rb:1173-1196`): needs a `with_temporary_connection_pool` test helper.

## Acceptance criteria

- [ ] The three tests ported into `base.test.ts` / `attribute-methods.test.ts` with Rails names, or each filed separately.
