---
title: "Machine specs, part 4 of 4"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers", "state-machines-test-helper"]
deps-rfc: []
est-loc: 740
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:40Z"
assignee: "state-machines-machine-specs-4"
blocked-by: null
closed-reason: null
---

## Context

Specs for `Machine`, split by file name. Those about an overridden `initialize` test the
constructor call in RFC § 5: a class that does not make the call has no initial state.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/machine/`:

- `machine_with_nil_action_test.rb` (21 lines, 2 tests)
- `machine_with_other_states_test.rb` (17 lines, 3 tests)
- `machine_with_owner_subclass_test.rb` (14 lines, 2 tests)
- `machine_with_paths_test.rb` (21 lines, 2 tests)
- `machine_with_private_action_test.rb` (33 lines, 7 tests)
- `machine_with_state_matchers_test.rb` (35 lines, 5 tests)
- `machine_with_state_with_matchers_test.rb` (15 lines, 1 test)
- `machine_with_states_test.rb` (42 lines, 10 tests)
- `machine_with_states_with_behaviors_test.rb` (19 lines, 2 tests)
- `machine_with_states_with_custom_human_names_test.rb` (14 lines, 2 tests)
- `machine_with_states_with_custom_values_test.rb` (16 lines, 2 tests)
- `machine_with_states_with_runtime_dependencies_test.rb` (15 lines, 2 tests)
- `machine_with_static_initial_state_test.rb` (43 lines, 8 tests)
- `machine_with_superclass_conflicting_helpers_after_definition_test.rb` (28 lines, 2 tests)
- `machine_with_transition_callbacks_test.rb` (142 lines, 15 tests)
- `machine_with_transitions_test.rb` (66 lines, 13 tests)
- `machine_with_unusual_names_test.rb` (130 lines, 15 tests)
- `machine_without_initialization_test.rb` (26 lines, 2 tests)
- `machine_without_initialize_test.rb` (11 lines, 1 test)
- `machine_without_integration_test.rb` (27 lines, 5 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
