---
title: "State specs, part 1 of 2, and StateContext specs"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 880
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:45Z"
assignee: "state-machines-state-specs-1"
blocked-by: null
closed-reason: null
---

## Context

Specs for `State` (first half by file name) and for the calls a state block forwards.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/state/`:

- `state_after_being_copied_test.rb` (15 lines, 1 test)
- `state_by_default_test.rb` (32 lines, 8 tests)
- `state_context_out_of_state_error_test.rb` (93 lines, 9 tests)
- `state_context_scoping_test.rb` (43 lines, 4 tests)
- `state_context_with_keyword_arguments_test.rb` (37 lines, 4 tests)
- `state_final_test.rb` (22 lines, 3 tests)
- `state_initial_test.rb` (11 lines, 1 test)
- `state_not_final_test.rb` (25 lines, 3 tests)
- `state_not_initial_test.rb` (11 lines, 1 test)
- `state_test.rb` (36 lines, 7 tests)
- `state_with_cached_lambda_value_test.rb` (24 lines, 4 tests)
- `state_with_conflicting_helpers_after_definition_test.rb` (33 lines, 3 tests)
- `state_with_conflicting_helpers_before_definition_test.rb` (28 lines, 2 tests)
- `state_with_conflicting_helpers_test.rb` (27 lines, 1 test)
- `state_with_conflicting_machine_name_test.rb` (19 lines, 1 test)
- `state_with_conflicting_machine_test.rb` (29 lines, 3 tests)
- `state_with_context_test.rb` (47 lines, 6 tests)

`vendor/state-machines/v0.306.0/test/unit/state_context/`:

- `state_context_proxy_test.rb` (20 lines, 2 tests)
- `state_context_proxy_with_if_and_unless_conditions_test.rb` (34 lines, 3 tests)
- `state_context_proxy_with_if_condition_test.rb` (49 lines, 6 tests)
- `state_context_proxy_with_multiple_if_conditions_test.rb` (26 lines, 2 tests)
- `state_context_proxy_with_multiple_unless_conditions_test.rb` (26 lines, 2 tests)
- `state_context_proxy_with_unless_condition_test.rb` (49 lines, 6 tests)
- `state_context_proxy_without_conditions_test.rb` (24 lines, 4 tests)
- `state_context_test.rb` (23 lines, 2 tests)
- `state_context_transition_test.rb` (79 lines, 16 tests)
- `state_context_with_matching_transition_test.rb` (22 lines, 2 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
