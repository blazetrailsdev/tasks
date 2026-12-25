---
title: "Machine specs, part 1 of 4"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 790
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:32Z"
assignee: "state-machines-machine-specs-1"
blocked-by: null
closed-reason: null
---

## Context

Specs for `Machine`, split by file name. Those about an overridden `initialize` test the
constructor call in RFC § 5: a class that does not make the call has no initial state.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/machine/`:

- `machine_after_being_copied_test.rb` (48 lines, 12 tests)
- `machine_after_changing_initial_state_test.rb` (21 lines, 4 tests)
- `machine_after_changing_owner_class_test.rb` (23 lines, 4 tests)
- `machine_by_default_test.rb` (122 lines, 37 tests)
- `machine_finder_custom_options_test.rb` (14 lines, 2 tests)
- `machine_finder_with_existing_machine_on_superclass_test.rb` (64 lines, 10 tests)
- `machine_finder_with_existing_on_same_class_test.rb` (28 lines, 4 tests)
- `machine_finder_without_existing_machine_test.rb` (20 lines, 3 tests)
- `machine_persistence_test.rb` (42 lines, 6 tests)
- `machine_state_initialization_test.rb` (41 lines, 7 tests)
- `machine_test.rb` (23 lines, 4 tests)
- `machine_with_action_already_overridden_test.rb` (18 lines, 2 tests)
- `machine_with_action_defined_in_class_test.rb` (28 lines, 6 tests)
- `machine_with_action_defined_in_included_module_test.rb` (38 lines, 8 tests)
- `machine_with_action_defined_in_prepended_module_test.rb` (38 lines, 8 tests)
- `machine_with_action_defined_in_superclass_test.rb` (32 lines, 7 tests)
- `machine_with_action_undefined_test.rb` (26 lines, 6 tests)
- `machine_with_cached_state_test.rb` (15 lines, 2 tests)
- `machine_with_class_helpers_test.rb` (151 lines, 13 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
