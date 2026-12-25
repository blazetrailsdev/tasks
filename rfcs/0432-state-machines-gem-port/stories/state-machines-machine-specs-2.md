---
title: "Machine specs, part 2 of 4"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:35Z"
assignee: "state-machines-machine-specs-2"
blocked-by: null
closed-reason: null
---

## Context

Specs for `Machine`, split by file name. Those about an overridden `initialize` test the
constructor call in RFC § 5: a class that does not make the call has no initial state.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/machine/`:

- `machine_with_conflicting_helpers_after_definition_test.rb` (189 lines, 17 tests)
- `machine_with_conflicting_helpers_before_definition_test.rb` (140 lines, 16 tests)
- `machine_with_custom_action_test.rb` (9 lines, 1 test)
- `machine_with_custom_attribute_test.rb` (78 lines, 16 tests)
- `machine_with_custom_initialize_test.rb` (21 lines, 2 tests)
- `machine_with_custom_integration_test.rb` (59 lines, 6 tests)
- `machine_with_custom_invalidation_test.rb` (29 lines, 2 tests)
- `machine_with_custom_name_test.rb` (44 lines, 12 tests)
- `machine_with_custom_plural_test.rb` (41 lines, 4 tests)
- `machine_with_dynamic_initial_state_test.rb` (54 lines, 7 tests)
- `machine_with_event_matchers_test.rb` (35 lines, 5 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
