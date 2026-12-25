---
title: "TransitionCollection specs, part 3 of 3"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 540
priority: null
pr: trails#11860
claim: "2026-12-25T19:04:02Z"
assignee: "state-machines-transition-collection-specs-3"
blocked-by: null
closed-reason: null
---

## Context

Specs for several transitions run together, and for events queued in an attribute
(`AttributeTransitionCollection`).

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/transition_collection/`:

- `transition_collection_with_different_actions_test.rb` (162 lines, 12 tests)
- `transition_collection_with_duplicate_actions_test.rb` (38 lines, 4 tests)
- `transition_collection_with_empty_actions_test.rb` (31 lines, 3 tests)
- `transition_collection_with_mixed_actions_test.rb` (33 lines, 3 tests)
- `transition_collection_with_previewed_transitions_test.rb` (48 lines, 4 tests)
- `transition_collection_with_skipped_actions_and_block_test.rb` (29 lines, 4 tests)
- `transition_collection_with_skipped_actions_test.rb` (63 lines, 6 tests)
- `transition_collection_with_skipped_after_callbacks_and_around_callbacks_test.rb` (37 lines, 4 tests)
- `transition_collection_with_skipped_after_callbacks_test.rb` (26 lines, 3 tests)
- `transition_collection_with_transactions_test.rb` (50 lines, 6 tests)
- `transition_collection_without_transactions_test.rb` (24 lines, 1 test)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
