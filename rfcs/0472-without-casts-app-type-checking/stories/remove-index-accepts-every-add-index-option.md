---
title: "removeIndex accepts every addIndex option, as Rails' remove_index does"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12027
claim: "2026-12-29T14:45:40Z"
assignee: "editor-plugin-reports-a-promise-as-a-view-condition"
blocked-by: null
closed-reason: null
---

## Context

A trailmap migration (trailmap#299) could not write the call Rails accepts, `removeIndex(table, { column: ["merge_commit_sha", "package"], unique: true })`: `unique` is a type error.

- `packages/activerecord/lib/migration.ts:105` `RemoveIndexOptions` has only `column`, `name`, `ifExists` and `algorithm`.
- `packages/activerecord/lib/connection-adapters/abstract/schema-statements.ts:346` and `connection-adapters/sqlite3-adapter.ts:432` type the options inline as `column`, `name` and `ifExists`, so they also lack `algorithm`. `migration/compatibility.ts:606` has a third copy.

In Rails, `remove_index(table_name, column_name = nil, **options)` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_statements.rb:998`) takes any `add_index` option. With `if_exists` it passes them all to `index_exists?`, whose `defined_for?` (`schema_definitions.rb:54`) reads `unique`, `valid`, `include` and `nulls_not_distinct`. `index_name_for_remove` (`schema_statements.rb:1698`) ignores the ones it does not use. The options also let a reversible `remove_index` be reverted to the same `add_index`.

trailmap's workaround is to leave `unique` out: `db/stats-sync-migrate/20261227000001_add_coverage_to_compare_stats.ts`.

## Acceptance criteria

- [ ] `removeIndex` accepts every `addIndex` option in its types, on `Migration`, `Table`, the abstract statements and each adapter, from one shared type instead of the inline copies.
- [ ] `removeIndex(t, { column, unique: true })` drops the index, and with `ifExists` an index whose uniqueness differs is not matched, as in Rails.
- [ ] Rolling back `removeIndex(t, cols, { unique: true })` in a `change` recreates a unique index.
