---
title: "Active Record: integer state columns"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-activerecord
packages: ["state-machines-activerecord"]
deps: ["state-machines-activerecord-direct-assignment"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:19Z"
assignee: "state-machines-activerecord-integer-columns"
blocked-by: null
closed-reason: null
---

## Context

On an integer column, state names are stored as numbers: each state's own `value`, or its
position in the list. Upstream registers the type while the class body runs, by reading the
column. The port uses `decorateAttributes` (RFC § 7), as `enum` does at
`packages/activerecord/lib/enum.ts:243`.

Most of these tests set `directAssignment: "deny"`, so that story comes first. Rows written by
the Ruby gem are covered by `state-machines-ruby-written-fixture`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-activerecord/v0.305.0/lib/state_machines/integrations/active_record/type/`:

- `integer.rb` (49 lines)

`vendor/state-machines-activerecord/v0.305.0/test/`:

- `machine_with_auto_indexed_integer_column_default_test.rb` (47 lines, 3 tests)
- `machine_with_different_integer_column_default_test.rb` (26 lines, 2 tests)
- `machine_with_same_integer_column_default_test.rb` (25 lines, 2 tests)
- `machine_with_explicit_integer_values_test.rb` (72 lines, 11 tests)
- `machine_with_integer_column_conversion_disabled_test.rb` (88 lines, 13 tests)
- `machine_with_integer_column_sti_subclass_test.rb` (49 lines, 5 tests)
- `machine_with_integer_column_test.rb` (70 lines, 10 tests)
- `machine_with_mixed_integer_values_test.rb` (43 lines, 6 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
- [ ] A model class evaluated before its schema is loaded gets the same type once it loads.
- [ ] The "different default" warning is checked when the schema loads, not while the class body runs.
