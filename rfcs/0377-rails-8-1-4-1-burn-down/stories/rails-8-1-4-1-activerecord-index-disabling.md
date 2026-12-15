---
title: "rails-8-1-4-1-activerecord-index-disabling"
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

Rails 8.1 adds index disabling (MySQL `INVISIBLE` / MariaDB `IGNORED`). None of it is ported, so the
`migrations-and-schema` burn-down (rails-8-1-4-1-activerecord-migrations-and-schema) left these:

- `AbstractAdapter#supports_disabling_indexes?` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract_adapter.rb:603`)
- `enable_index` / `disable_index` (abstract `schema_statements.rb`, `abstract_mysql_adapter.rb`), MySQL `IndexDefinition#enabled` / `disabled?` (`mysql/schema_definitions.rb:52-66`), `mysql/schema_statements.rb:37,88,240`
- `SchemaDumper#index_parts`' `enabled:` part (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/schema_dumper.rb:280`); its bump-ledger row (`schema_dumper.rb:index_parts`) is still open.
- `CommandRecorder` already records and inverts `enable_index` / `disable_index` (trails `packages/activerecord/lib/migration/command-recorder.ts`).

Tests (all gated on `supports_disabling_indexes?` in Rails):

- `migration/command_recorder_test.rb:330-348` (invert add/remove index with disabled option, invert disable/enable index)
- `migration/change_table_test.rb` (column creates column with disabled index, index creates disabled index, disable/enable index)
- `migration/columns_test.rb` column with disabled index; `migration/references_index_test.rb` creates invisible index
- `migration/index_test.rb:342-361`; `active_record_schema_test.rb` schema load for index visibility; `schema_dumper_test.rb` schema dumps index visibility

## Acceptance criteria

- [ ] `supports_disabling_indexes?`, `enable_index`, `disable_index` and MySQL `IndexDefinition#enabled` ported at their Rails names.
- [ ] `index_parts` emits `enabled: false` as Rails does; `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin schema_dumper.rb --package activerecord --method index_parts` clears its ledger row.
- [ ] The tests above ported with Rails' gate.
