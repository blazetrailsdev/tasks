---
title: "Check indexes, removed columns, renames, execute and forced tables"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-checks
packages: ["strong-migrations"]
deps: ["strong-migrations-code-samples"]
deps-rfc: []
est-loc: 800
priority: null
pr: trails#11811
claim: "2026-12-24T18:28:44Z"
assignee: "strong-migrations-checks-indexes-removals-and-renames"
blocked-by: null
---

## Context

Upstream: `checks.rb` `check_add_index` (138-164), `check_remove_column` (428-457),
`check_rename_column`, `check_rename_table`, `check_execute`, `check_change_table`,
`check_create_table`, `check_create_join_table` (401-426, 482-500), and the algorithm and
lock helpers (547-560). Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

`AddIndexUp` (`test/migrations/add_index.rb:26`) uses `def self.up`. RFC § Design 2 says
how to port it. The `safe_by_default` arm is added by
`strong-migrations-safe-by-default-indexes-and-constraints`.

## Acceptance criteria

- [ ] The checks above are ported with Ruby's branches and order.
- [ ] Ported tests: `add_index_test.rb` without its `auto_analyze` and `remove_invalid_indexes` cases (18 of 22), `remove_column_test.rb` (7), and from `misc_test.rb`: `execute_arbitrary_sql`, `rename_column`, `rename_table`, `create_table_force`, `create_join_table`, `create_join_table_force`, `target_version_outside_developer_env`, `unsupported_adapter` (8).
- [ ] `createTable` with `force: true` is stopped in a migration and runs in `Schema.define` and in a `Schema.get(8.1)` class.
- [ ] The samples for `addIndex` and `removeColumn` pass the type-check-and-run test.
- [ ] On PostgreSQL, each of: index without `concurrently`, removed column, renamed column, renamed table is stopped, and passes inside `safetyAssured`.
