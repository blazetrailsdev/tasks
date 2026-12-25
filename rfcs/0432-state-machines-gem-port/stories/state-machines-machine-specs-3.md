---
title: "Machine specs, part 3 of 4"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 720
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:37Z"
assignee: "state-machines-machine-specs-3"
blocked-by: null
closed-reason: null
---

## Context

Specs for `Machine`, split by file name. Those about an overridden `initialize` test the
constructor call in RFC § 5: a class that does not make the call has no initial state.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/machine/`:

- `machine_with_events_test.rb` (42 lines, 8 tests)
- `machine_with_events_with_custom_human_names_test.rb` (14 lines, 2 tests)
- `machine_with_events_with_transitions_test.rb` (29 lines, 4 tests)
- `machine_with_existing_event_test.rb` (14 lines, 2 tests)
- `machine_with_existing_machines_on_owner_class_test.rb` (17 lines, 2 tests)
- `machine_with_existing_machines_with_same_attributes_on_owner_class_test.rb` (55 lines, 7 tests)
- `machine_with_existing_machines_with_same_attributes_on_owner_subclass_test.rb` (25 lines, 3 tests)
- `machine_with_existing_state_test.rb` (21 lines, 4 tests)
- `machine_with_extension_options_test.rb` (115 lines, 15 tests)
- `machine_with_failure_callbacks_test.rb` (36 lines, 5 tests)
- `machine_with_helpers_test.rb` (11 lines, 1 test)
- `machine_with_initial_state_with_value_and_owner_default_test.rb` (22 lines, 1 test)
- `machine_with_initialize_and_super_test.rb` (15 lines, 1 test)
- `machine_with_initialize_arguments_and_block_test.rb` (25 lines, 3 tests)
- `machine_with_initialize_without_super_test.rb` (13 lines, 1 test)
- `machine_with_instance_helpers_test.rb` (151 lines, 13 tests)
- `machine_with_integration_test.rb` (53 lines, 7 tests)
- `machine_with_multiple_events_test.rb` (26 lines, 3 tests)
- `machine_with_namespace_test.rb` (40 lines, 5 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
