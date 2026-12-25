---
title: "TransitionCollection specs, part 2 of 3"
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
claim: "2026-12-25T19:04:00Z"
assignee: "state-machines-transition-collection-specs-2"
blocked-by: null
closed-reason: null
---

## Context

Specs for several transitions run together, and for events queued in an attribute
(`AttributeTransitionCollection`).

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/transition_collection/`:

- `transition_collection_test.rb` (21 lines, 2 tests)
- `transition_collection_valid_test.rb` (46 lines, 4 tests)
- `transition_collection_with_action_error_test.rb` (57 lines, 7 tests)
- `transition_collection_with_action_failed_test.rb` (52 lines, 7 tests)
- `transition_collection_with_action_hook_and_block_test.rb` (15 lines, 2 tests)
- `transition_collection_with_action_hook_and_skipped_action_test.rb` (15 lines, 2 tests)
- `transition_collection_with_action_hook_and_skipped_after_callbacks_test.rb` (30 lines, 7 tests)
- `transition_collection_with_action_hook_base.rb` (24 lines)
- `transition_collection_with_action_hook_error_test.rb` (24 lines, 2 tests)
- `transition_collection_with_action_hook_invalid_test.rb` (15 lines, 2 tests)
- `transition_collection_with_action_hook_multiple_test.rb` (64 lines, 9 tests)
- `transition_collection_with_action_hook_test.rb` (36 lines, 9 tests)
- `transition_collection_with_action_hook_with_different_actions_test.rb` (38 lines, 7 tests)
- `transition_collection_with_action_hook_with_nil_action_test.rb` (33 lines, 7 tests)
- `transition_collection_with_after_callback_halt_test.rb` (44 lines, 4 tests)
- `transition_collection_with_before_callback_halt_test.rb` (47 lines, 5 tests)
- `transition_collection_with_block_test.rb` (37 lines, 4 tests)
- `transition_collection_with_callbacks_test.rb` (122 lines, 12 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
