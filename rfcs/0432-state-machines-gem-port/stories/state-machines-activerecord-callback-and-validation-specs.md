---
title: "Active Record: callbacks, dirty tracking and validation"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-activerecord
packages: ["state-machines-activerecord"]
deps: ["state-machines-activerecord-base"]
deps-rfc: []
est-loc: 640
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:26Z"
assignee: "state-machines-activerecord-callback-and-validation-specs"
blocked-by: null
closed-reason: null
---

## Context

Callbacks around a save, what counts as changed when an event leaves the state the same, and
why an event was refused. `reload` clears a recorded refusal.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-activerecord/v0.305.0/test/`:

- `machine_with_callbacks_test.rb` (135 lines, 14 tests)
- `machine_with_dirty_attribute_and_custom_attributes_during_loopback_test.rb` (19 lines, 2 tests)
- `machine_with_dirty_attribute_and_state_events_test.rb` (16 lines, 2 tests)
- `machine_with_dirty_attributes_and_custom_attribute_test.rb` (25 lines, 3 tests)
- `machine_with_dirty_attributes_during_loopback_test.rb` (17 lines, 2 tests)
- `machine_with_dirty_attributes_test.rb` (27 lines, 4 tests)
- `machine_with_failed_action_test.rb` (35 lines, 4 tests)
- `machine_with_failed_after_callbacks_test.rb` (35 lines, 4 tests)
- `machine_with_failed_before_callbacks_test.rb` (36 lines, 4 tests)
- `machine_with_state_driven_validations_test.rb` (28 lines, 3 tests)
- `machine_with_validations_and_custom_attribute_test.rb` (16 lines, 1 test)
- `machine_with_validations_test.rb` (30 lines, 5 tests)
- `machine_with_refusal_reasons_test.rb` (146 lines, 22 tests)
- `machine_multiple_with_halting_event_test.rb` (30 lines, 2 tests)
- `machine_nested_action_test.rb` (30 lines, 2 tests)
- `machine_errors_test.rb` (16 lines, 2 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
