---
title: "Event specs, part 2 of 2"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 590
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:27Z"
assignee: "state-machines-event-specs-2"
blocked-by: null
closed-reason: null
---

## Context

Specs for `Event`, split by file name to keep each pull request reviewable.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/event/`:

- `event_with_human_name_test.rb` (11 lines, 1 test)
- `event_with_invalid_current_state_test.rb` (24 lines, 3 tests)
- `event_with_machine_action_test.rb` (25 lines, 2 tests)
- `event_with_marshalling_test.rb` (37 lines, 3 tests)
- `event_with_matching_disabled_transitions_test.rb` (87 lines, 11 tests)
- `event_with_matching_enabled_transitions_test.rb` (57 lines, 7 tests)
- `event_with_multiple_transitions_test.rb` (49 lines, 7 tests)
- `event_with_namespace_test.rb` (27 lines, 6 tests)
- `event_with_transition_with_blacklisted_to_state_test.rb` (49 lines, 7 tests)
- `event_with_transition_with_loopback_state_test.rb` (29 lines, 4 tests)
- `event_with_transition_with_nil_to_state_test.rb` (29 lines, 4 tests)
- `event_with_transition_with_whitelisted_to_state_test.rb` (40 lines, 6 tests)
- `event_with_transition_without_to_state_test.rb` (29 lines, 4 tests)
- `event_with_transitions_test.rb` (25 lines, 4 tests)
- `event_without_matching_transitions_test.rb` (31 lines, 6 tests)
- `event_without_transitions_test.rb` (22 lines, 4 tests)
- `invalid_event_test.rb` (16 lines, 3 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
