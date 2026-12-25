---
title: "Event specs, part 1 of 2"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers", "state-machines-test-helper"]
deps-rfc: []
est-loc: 800
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:25Z"
assignee: "state-machines-event-specs-1"
blocked-by: null
closed-reason: null
---

## Context

Specs for `Event`, split by file name to keep each pull request reviewable.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/event/`:

- `event_after_being_copied_test.rb` (14 lines, 2 tests)
- `event_by_default_test.rb` (45 lines, 12 tests)
- `event_context_test.rb` (13 lines, 1 test)
- `event_initialize_test.rb` (26 lines, 5 tests)
- `event_on_failure_test.rb` (46 lines, 3 tests)
- `event_test.rb` (27 lines, 4 tests)
- `event_transitions_test.rb` (48 lines, 12 tests)
- `event_with_branch_callbacks_test.rb` (254 lines, 31 tests)
- `event_with_conflicting_helpers_after_definition_test.rb` (63 lines, 6 tests)
- `event_with_conflicting_helpers_before_definition_test.rb` (48 lines, 5 tests)
- `event_with_conflicting_machine_test.rb` (38 lines, 3 tests)
- `event_with_dynamic_human_name_test.rb` (21 lines, 3 tests)
- `event_with_guard_arguments_test.rb` (148 lines, 10 tests)

`vendor/state-machines/v0.306.0/test/files/integrations/`:

- `event_on_failure_integration.rb` (9 lines)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
