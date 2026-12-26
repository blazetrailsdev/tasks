---
title: "Active Record: state columns, defaults and initial states"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-activerecord
packages: ["state-machines-activerecord"]
deps: ["state-machines-activerecord-integer-columns"]
deps-rfc: []
est-loc: 720
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:17Z"
assignee: "state-machines-activerecord-state-column-specs"
blocked-by: null
closed-reason: null
---

## Context

A column's default can name the initial state, and a state attribute may have no column at
all. Some of these tests use integer columns and `directAssignment: "deny"`, so both stories
come first.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-activerecord/v0.305.0/test/`:

- `machine_with_aliased_attribute_test.rb` (16 lines, 1 test)
- `machine_with_column_state_attribute_test.rb` (33 lines, 7 tests)
- `machine_with_custom_attribute_test.rb` (18 lines, 1 test)
- `machine_with_different_column_default_test.rb` (25 lines, 2 tests)
- `machine_with_same_column_default_test.rb` (22 lines, 2 tests)
- `machine_with_dynamic_initial_state_test.rb` (81 lines, 11 tests)
- `machine_with_static_initial_state_test.rb` (132 lines, 15 tests)
- `machine_with_initialized_aliased_attribute_test.rb` (18 lines, 2 tests)
- `machine_with_initialized_state_test.rb` (39 lines, 8 tests)
- `machine_with_non_column_state_attribute_defined_test.rb` (23 lines, 4 tests)
- `machine_with_schema_default_initial_state_test.rb` (136 lines, 17 tests)
- `machine_with_transient_state_attribute_test.rb` (98 lines, 10 tests)
- `machine_with_states_test.rb` (11 lines, 1 test)
- `machine_with_events_test.rb` (11 lines, 1 test)
- `machine_with_loopback_test.rb` (17 lines, 1 test)
- `machine_unmigrated_test.rb` (10 lines, 1 test)
- `machine_without_database_test.rb` (16 lines, 1 test)
- `model_test.rb` (13 lines, 2 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
- [ ] Declaring a machine before the table exists does not raise and does not query.
