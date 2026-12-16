---
title: "rails-8-1-4-1-activerecord-sqlite3-perform-query-and-cast-type"
status: in-progress
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps:
  - rails-8-1-4-1-activerecord-calculations-and-results
  - rails-8-1-4-1-activerecord-connection-adapters
deps-rfc: []
est-loc: null
priority: null
pr: trails#11503
claim: "2026-12-16T16:24:49Z"
assignee: "rails-8-1-4-1-activerecord-base-tests-remaining"
blocked-by: null
closed-reason: null
---

## Context

Split from `rails-8-1-4-1-activerecord-sqlite3`. Four ledger rows need prerequisites that other in-flight stories own:

- `connection_adapters/sqlite3/database_statements.rb` `perform_query` / `affected_rows` and `connection_adapters/sqlite3_adapter.rb` `perform_query`
  (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/sqlite3/database_statements.rb:86-144`):
  8.1 reads `raw_connection.total_changes` before and after the statement, builds
  `ActiveRecord::Result.empty(affected_rows:)` / `Result.new(columns, rows, stmt.types.map { type_map.lookup(t) }, affected_rows:)`,
  closes the statement only when not prepared, sets `notification_payload[:affected_rows]`, and `affected_rows(result)` is `result.affected_rows`
  (drops `@last_affected_rows`). Needs `Result#affectedRows` and the array `column_types` arm from
  `rails-8-1-4-1-activerecord-calculations-and-results` (trails#11461). `SQLite3::Database#totalChanges` is already ported
  (`packages/sqlite3/lib/database.ts`). Remove `_lastAffectedRows` from `sqlite3-adapter.ts` and rewrite the
  `affectedRows` cases in `test/cases/adapters/sqlite3/sqlite3-adapter-perform-query.trails.test.ts` to read the result.
- `connection_adapters/sqlite3/schema_statements.rb` `new_column_from_field` (`:148-156`) passes
  `lookup_cast_type(field["type"])` as `Column.new`'s new second argument, and `sqlite3_adapter.rb` `copy_table`
  (`:660-662`) reads `column.fetch_cast_type(self)`. Both need `Column#initialize`'s `cast_type` and
  `Column#fetch_cast_type` (`connection_adapters/column.rb:20-34`) from `rails-8-1-4-1-activerecord-connection-adapters`.
  `sqlite3_adapter_test.rb`'s `test_rowid_changes_column_equality` / `test_generated_type_changes_column_equality` change with it.

## Acceptance criteria

- [ ] `performQuery` / `affectedRows` match `database_statements.rb:86-144`; `_lastAffectedRows` is gone.
- [ ] `newColumnFromField` passes the cast type; `copyTable` calls `column.fetchCastType(this)`.
- [ ] `body-pins.ts --pin` for those methods; `vendor/rails/bump-ledger/rails.json` holds no sqlite3 row.
