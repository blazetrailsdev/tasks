---
title: "Transition specs, part 2 of 3"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:52Z"
assignee: "state-machines-transition-specs-2"
blocked-by: null
closed-reason: null
---

## Context

Specs for one transition: its callbacks, halting, rollback and preview.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/transition/`:

- `transition_transient_test.rb` (16 lines, 1 test)
- `transition_with_action_test.rb` (20 lines, 2 tests)
- `transition_with_after_callbacks_skipped_test.rb` (141 lines, 11 tests)
- `transition_with_after_callbacks_test.rb` (78 lines, 10 tests)
- `transition_with_around_callbacks_test.rb` (165 lines, 16 tests)
- `transition_with_before_callbacks_skipped_test.rb` (23 lines, 2 tests)
- `transition_with_before_callbacks_test.rb` (87 lines, 12 tests)
- `transition_with_custom_machine_attribute_test.rb` (22 lines, 2 tests)
- `transition_with_different_states_test.rb` (15 lines, 1 test)
- `transition_with_dynamic_to_value_test.rb` (16 lines, 1 test)
- `transition_with_failure_callbacks_test.rb` (71 lines, 9 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
