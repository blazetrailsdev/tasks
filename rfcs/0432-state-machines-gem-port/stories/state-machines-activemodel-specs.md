---
title: "ActiveModel specs, second half"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-activemodel
packages: ["state-machines-activemodel"]
deps: ["state-machines-activemodel-integration"]
deps-rfc: []
est-loc: 570
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:12Z"
assignee: "state-machines-activemodel-specs"
blocked-by: null
closed-reason: null
---

## Context

The rest of the integration's suite, by file name.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-activemodel/v0.300.0/test/`:

- `machine_with_failed_before_callbacks_test.rb` (26 lines, 3 tests)
- `machine_with_initialized_aliased_attribute_test.rb` (30 lines, 2 tests)
- `machine_with_initialized_state_test.rb` (28 lines, 4 tests)
- `machine_with_internationalization_test.rb` (124 lines, 14 tests)
- `machine_with_model_state_attribute_test.rb` (24 lines, 5 tests)
- `machine_with_non_model_state_attribute_undefined_test.rb` (20 lines, 3 tests)
- `machine_with_refusal_reasons_test.rb` (108 lines, 15 tests)
- `machine_with_state_driven_validations_test.rb` (26 lines, 3 tests)
- `machine_with_states_test.rb` (11 lines, 1 test)
- `machine_with_static_initial_state_test.rb` (11 lines, 1 test)
- `machine_with_validations_and_custom_attribute_test.rb` (16 lines, 1 test)
- `machine_with_validations_test.rb` (34 lines, 5 tests)
- `state_human_name_test.rb` (111 lines, 9 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
