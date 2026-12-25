---
title: "Transition specs, part 3 of 3"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 610
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:55Z"
assignee: "state-machines-transition-specs-3"
blocked-by: null
closed-reason: null
---

## Context

Specs for one transition: its callbacks, halting, rollback and preview.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/transition/`:

- `transition_with_invalid_nodes_test.rb` (23 lines, 4 tests)
- `transition_with_mixed_callbacks_test.rb` (143 lines, 8 tests)
- `transition_with_multiple_after_callbacks_test.rb` (34 lines, 3 tests)
- `transition_with_multiple_around_callbacks_test.rb` (164 lines, 11 tests)
- `transition_with_multiple_before_callbacks_test.rb` (34 lines, 3 tests)
- `transition_with_multiple_failure_callbacks_test.rb` (34 lines, 3 tests)
- `transition_with_namespace_test.rb` (36 lines, 8 tests)
- `transition_with_perform_arguments_test.rb` (27 lines, 2 tests)
- `transition_with_transactions_test.rb` (34 lines, 1 test)
- `transition_without_callbacks_test.rb` (29 lines, 4 tests)
- `transition_without_reading_state_test.rb` (18 lines, 2 tests)
- `transition_without_running_action_test.rb` (37 lines, 6 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
