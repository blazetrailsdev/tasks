---
title: "TransitionCollection specs, part 1 of 3"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 670
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:57Z"
assignee: "state-machines-transition-collection-specs-1"
blocked-by: null
closed-reason: null
---

## Context

Specs for several transitions run together, and for events queued in an attribute
(`AttributeTransitionCollection`).

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/transition_collection/`:

- `attribute_transition_collection_by_default_test.rb` (18 lines, 4 tests)
- `attribute_transition_collection_marshalling_test.rb` (57 lines, 5 tests)
- `attribute_transition_collection_with_action_error_test.rb` (35 lines, 3 tests)
- `attribute_transition_collection_with_action_failed_test.rb` (35 lines, 4 tests)
- `attribute_transition_collection_with_after_callback_error_test.rb` (25 lines, 2 tests)
- `attribute_transition_collection_with_after_callback_halt_test.rb` (25 lines, 3 tests)
- `attribute_transition_collection_with_around_after_yield_callback_error_test.rb` (25 lines, 2 tests)
- `attribute_transition_collection_with_around_callback_after_yield_error_test.rb` (28 lines, 2 tests)
- `attribute_transition_collection_with_around_callback_after_yield_halt_test.rb` (28 lines, 3 tests)
- `attribute_transition_collection_with_around_callback_before_yield_halt_test.rb` (25 lines, 3 tests)
- `attribute_transition_collection_with_before_callback_error_test.rb` (25 lines, 2 tests)
- `attribute_transition_collection_with_before_callback_halt_test.rb` (25 lines, 3 tests)
- `attribute_transition_collection_with_callbacks_test.rb` (60 lines, 6 tests)
- `attribute_transition_collection_with_event_transitions_test.rb` (32 lines, 4 tests)
- `attribute_transition_collection_with_events_test.rb` (35 lines, 4 tests)
- `attribute_transition_collection_with_nested_transitions_test.rb` (40 lines, 6 tests)
- `attribute_transition_collection_with_skipped_after_callbacks_test.rb` (34 lines, 3 tests)
- `transition_collection_by_default_test.rb` (18 lines, 4 tests)
- `transition_collection_empty_with_block_test.rb` (18 lines, 4 tests)
- `transition_collection_empty_without_block_test.rb` (10 lines, 1 test)
- `transition_collection_invalid_test.rb` (17 lines, 3 tests)
- `transition_collection_partial_invalid_test.rb` (58 lines, 9 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
