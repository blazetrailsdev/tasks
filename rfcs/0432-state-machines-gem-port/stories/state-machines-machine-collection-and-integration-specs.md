---
title: "MachineCollection, integration and InvalidTransition specs"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-functional-specs-vehicle"]
deps-rfc: []
est-loc: 720
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:42Z"
assignee: "state-machines-machine-collection-and-integration-specs"
blocked-by: null
closed-reason: null
---

## Context

Specs for several machines on one class, the integration registry, and the errors that name a
machine. `integration_matcher_test.rb` loads the shared `Vehicle` model.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/machine_collection/`:

- `machine_collection_by_default_test.rb` (9 lines, 1 test)
- `machine_collection_fire_test.rb` (63 lines, 5 tests)
- `machine_collection_fire_with_transactions_test.rb` (42 lines, 3 tests)
- `machine_collection_fire_with_validations_test.rb` (59 lines, 3 tests)
- `machine_collection_state_initialization_test.rb` (86 lines, 13 tests)
- `machine_collection_transitions_with_blank_events_test.rb` (20 lines, 2 tests)
- `machine_collection_transitions_with_custom_options_test.rb` (16 lines, 1 test)
- `machine_collection_transitions_with_different_actions_test.rb` (22 lines, 1 test)
- `machine_collection_transitions_with_exisiting_transitions_test.rb` (20 lines, 2 tests)
- `machine_collection_transitions_with_invalid_events_test.rb` (20 lines, 2 tests)
- `machine_collection_transitions_with_same_actions_test.rb` (25 lines, 2 tests)
- `machine_collection_transitions_with_transition_test.rb` (20 lines, 2 tests)
- `machine_collection_transitions_without_events_test.rb` (20 lines, 2 tests)
- `machine_collection_transitions_without_transition_test.rb` (21 lines, 2 tests)

`vendor/state-machines/v0.306.0/test/unit/integration/`:

- `integration_options_test.rb` (84 lines, 6 tests)

`vendor/state-machines/v0.306.0/test/unit/integrations/`:

- `integration_finder_test.rb` (13 lines, 2 tests)
- `integration_matcher_test.rb` (24 lines, 4 tests)

`vendor/state-machines/v0.306.0/test/unit/invalid_transition/`:

- `invalid_parallel_transition_test.rb` (17 lines, 3 tests)
- `invalid_transition_test.rb` (43 lines, 10 tests)
- `invalid_transition_with_integration_test.rb` (36 lines, 2 tests)
- `invalid_transition_with_namespace_test.rb` (24 lines, 4 tests)

`vendor/state-machines/v0.306.0/test/unit/error/`:

- `error_by_default_test.rb` (17 lines, 3 tests)
- `error_with_message_test.rb` (19 lines, 3 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
