---
title: "rails-8-1-4-1-activerecord-index-visibility-schema-tests"
status: in-progress
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11471
claim: "2026-12-16T12:25:23Z"
assignee: "rails-8-1-4-1-activerecord-index-visibility-schema-tests"
blocked-by: null
closed-reason: null
---

## Context

The index-disabling port (`rails-8-1-4-1-activerecord-index-disabling`) shipped
`enable_index` / `disable_index`, MySQL `IndexDefinition#enabled`, and the
`index_parts` `enabled:` part, with the migration / command-recorder / change-table
tests. Two schema round-trip tests, MySQL-gated on `supports_disabling_indexes?`,
were not ported:

- `vendor/rails/v8.1.4.1/activerecord/test/cases/active_record_schema_test.rb:125` `test_schema_load_for_index_visibility`
- `vendor/rails/v8.1.4.1/activerecord/test/cases/schema_dumper_test.rb:222` `test_schema_dumps_index_visibility`

trails: `packages/activerecord/test/cases/active-record-schema.test.ts`,
`packages/activerecord/test/cases/schema-dumper.test.ts`; gate
`itIfSupports("disabling_indexes", ...)` in `test/support/supports.ts`.

## Acceptance criteria

- [ ] Both tests ported with Rails' names and gate, passing on the MariaDB lane.
