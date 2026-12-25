---
title: "State specs, part 2 of 2, and StateCollection specs"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers", "state-machines-test-helper"]
deps-rfc: []
est-loc: 950
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:47Z"
assignee: "state-machines-state-specs-2"
blocked-by: null
closed-reason: null
---

## Context

Specs for `State` (second half by file name) and for looking a state up by name or value.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/state/`:

- `state_with_dynamic_human_name_test.rb` (21 lines, 3 tests)
- `state_with_existing_context_method_test.rb` (21 lines, 1 test)
- `state_with_human_name_test.rb` (11 lines, 1 test)
- `state_with_integer_value_test.rb` (26 lines, 5 tests)
- `state_with_integration_ignoring_method_conflicts_test.rb` (39 lines, 3 tests)
- `state_with_invalid_method_call_test.rb` (18 lines, 1 test)
- `state_with_lambda_value_test.rb` (33 lines, 6 tests)
- `state_with_matcher_test.rb` (15 lines, 2 tests)
- `state_with_multiple_contexts_test.rb` (46 lines, 5 tests)
- `state_with_name_test.rb` (34 lines, 8 tests)
- `state_with_namespace_test.rb` (18 lines, 3 tests)
- `state_with_nil_value_test.rb` (28 lines, 6 tests)
- `state_with_redefined_context_method_test.rb` (36 lines, 2 tests)
- `state_with_symbolic_value_test.rb` (26 lines, 5 tests)
- `state_with_valid_inherited_method_call_for_current_state_test.rb` (34 lines, 3 tests)
- `state_with_valid_method_call_for_current_state_test.rb` (27 lines, 4 tests)
- `state_with_valid_method_call_for_different_state_test.rb` (32 lines, 4 tests)
- `state_without_cached_lambda_value_test.rb` (22 lines, 3 tests)
- `state_without_name_test.rb` (31 lines, 7 tests)

`vendor/state-machines/v0.306.0/test/unit/state_collection/`:

- `state_collection_by_default_test.rb` (16 lines, 3 tests)
- `state_collection_string_test.rb` (27 lines, 5 tests)
- `state_collection_test.rb` (58 lines, 13 tests)
- `state_collection_value_lookup_test.rb` (90 lines, 13 tests)
- `state_collection_with_custom_state_values_test.rb` (22 lines, 3 tests)
- `state_collection_with_event_transitions_test.rb` (32 lines, 4 tests)
- `state_collection_with_initial_state_test.rb` (38 lines, 6 tests)
- `state_collection_with_namespace_test.rb` (16 lines, 2 tests)
- `state_collection_with_nil_and_blank_states_test.rb` (50 lines, 6 tests)
- `state_collection_with_state_behaviors_test.rb` (32 lines, 4 tests)
- `state_collection_with_state_matchers_test.rb` (22 lines, 3 tests)
- `state_collection_with_transition_callbacks_test.rb` (32 lines, 4 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
