---
title: "EventCollection, Path and PathCollection specs"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 950
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:30Z"
assignee: "state-machines-event-collection-and-path-specs"
blocked-by: null
closed-reason: null
---

## Context

Specs for the event collection and for the routes between states.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/event_collection/`:

- `event_collection_attribute_with_machine_action_test.rb` (47 lines, 7 tests)
- `event_collection_attribute_with_namespaced_machine_test.rb` (27 lines, 3 tests)
- `event_collection_by_default_test.rb` (21 lines, 4 tests)
- `event_collection_test.rb` (24 lines, 5 tests)
- `event_collection_with_custom_machine_attribute_test.rb` (23 lines, 2 tests)
- `event_collection_with_events_with_transitions_test.rb` (57 lines, 12 tests)
- `event_collection_with_multiple_events_test.rb` (20 lines, 1 test)
- `event_collection_with_validations_test.rb` (55 lines, 4 tests)
- `event_collection_without_machine_action_test.rb` (14 lines, 1 test)
- `event_string_collection_test.rb` (24 lines, 5 tests)

`vendor/state-machines/v0.306.0/test/unit/path/`:

- `path_by_default_test.rb` (41 lines, 10 tests)
- `path_test.rb` (12 lines, 1 test)
- `path_with_available_transitions_after_reaching_target_test.rb` (34 lines, 2 tests)
- `path_with_available_transitions_test.rb` (45 lines, 5 tests)
- `path_with_deep_target_reached_test.rb` (42 lines, 3 tests)
- `path_with_deep_target_test.rb` (35 lines, 2 tests)
- `path_with_duplicates_test.rb` (26 lines, 3 tests)
- `path_with_encountered_transitions_test.rb` (29 lines, 2 tests)
- `path_with_guarded_transitions_test.rb` (34 lines, 2 tests)
- `path_with_reached_target_test.rb` (29 lines, 2 tests)
- `path_with_transitions_test.rb` (42 lines, 8 tests)
- `path_with_unreached_target_test.rb` (25 lines, 2 tests)
- `path_without_transitions_test.rb` (19 lines, 1 test)

`vendor/state-machines/v0.306.0/test/unit/path_collection/`:

- `path_collection_by_default_test.rb` (35 lines, 8 tests)
- `path_collection_test.rb` (20 lines, 3 tests)
- `path_collection_with_deep_paths_test.rb` (40 lines, 1 test)
- `path_collection_with_duplicate_nodes_test.rb` (26 lines, 3 tests)
- `path_collection_with_from_state_test.rb` (22 lines, 2 tests)
- `path_collection_with_paths_test.rb` (38 lines, 6 tests)
- `path_collection_with_to_state_test.rb` (26 lines, 1 test)
- `path_with_guarded_paths_test.rb` (22 lines, 2 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
