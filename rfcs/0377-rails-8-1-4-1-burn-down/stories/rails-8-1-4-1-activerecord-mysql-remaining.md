---
title: "rails-8-1-4-1-activerecord-mysql-remaining"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps:
  - rails-8-1-4-1-activerecord-migrations-and-schema
  - rails-8-1-4-1-activerecord-connection-adapters
  - rails-8-1-4-1-activerecord-calculations-and-results
deps-rfc: []
est-loc: null
priority: null
pr: trails#11515
claim: "2026-12-17T00:08:30Z"
assignee: "rails-8-1-4-1-activerecord-base-tests-remaining"
blocked-by: null
closed-reason: null
---

## Context

Split from `rails-8-1-4-1-activerecord-mysql`, whose PR re-verified and pinned the
mysql task class and every mysql adapter body that needed nothing from another
story. Seven bump-ledger rows remain, each needing a change another story owns:

- `connection_adapters/mysql/schema_creation.rb` `visit_IndexDefinition` and
  `connection_adapters/mysql/schema_statements.rb` / `abstract_mysql_adapter.rb` `indexes`
  (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/mysql/schema_creation.rb:52-53`,
  `mysql/schema_statements.rb:24-40,72,82-90,238-242`): need the index-disabling feature
  (`IndexDefinition#disabled?`, `MySQL::IndexDefinition`, `supports_disabling_indexes?`,
  `valid_index_options`), owned by `rails-8-1-4-1-activerecord-migrations-and-schema`.
- `new_column_from_field` (`mysql/schema_statements.rb:191-219`, ledgered under both
  `mysql/schema_statements.rb` and `abstract_mysql_adapter.rb`): the body is converged
  except the new `lookup_cast_type(type_metadata.sql_type)` argument to `Column.new`,
  which needs `Column#initialize`'s `cast_type` (`connection_adapters/column.rb`),
  owned by `rails-8-1-4-1-activerecord-connection-adapters`.
- `cast_result` (`mysql2/database_statements.rb:116-127`, ledgered under both
  `mysql2/database_statements.rb` and `mysql2_adapter.rb`): needs
  `Result.empty(affected_rows:)` (`result.rb:99-105`), owned by
  `rails-8-1-4-1-activerecord-calculations-and-results`.

TS: `packages/activerecord/lib/connection-adapters/mysql/schema-creation.ts`
(`visitIndexDefinition`), `mysql/schema-statements.ts` (`indexes`, `newColumnFromField`),
`mysql2/database-statements.ts` (`castResult`).

## Acceptance criteria

- [ ] Each body above matches v8.1.4.1, then `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin <file> --package activerecord --method <name>` for each.
- [ ] `vendor/rails/bump-ledger/rails.json` holds no row for these seven units.
