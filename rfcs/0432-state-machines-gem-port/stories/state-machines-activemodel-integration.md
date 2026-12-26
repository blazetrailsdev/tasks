---
title: "The ActiveModel integration"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-activemodel
packages: ["state-machines-activemodel"]
deps: ["state-machines-model-constructors"]
deps-rfc: []
est-loc: 870
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:09Z"
assignee: "state-machines-activemodel-integration"
blocked-by: null
closed-reason: null
---

## Context

Validation errors when an event is refused, translated state and event names, and a queued
event run by validation. Active Record builds on all of it.

- `define_validation_hook` passes the machine itself to `set_callback`, which calls
  `around_validation` on it.
- A callback that answers `false` halts (`callback_terminator`).
- The locale file holds functions, so it is a `.ts` file added to the I18n load path from
  `onLoad("i18n")`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-activemodel/v0.300.0/lib/`:

- `state_machines-activemodel.rb` (5 lines)

`vendor/state-machines-activemodel/v0.300.0/lib/state_machines/integrations/`:

- `active_model.rb` (109 lines)

`vendor/state-machines-activemodel/v0.300.0/lib/state_machines/integrations/active_model/`:

- `locale.rb` (11 lines)
- `version.rb` (7 lines)

`vendor/state-machines-activemodel/v0.300.0/test/`:

- `test_helper.rb` (35 lines)
- `event_human_name_test.rb` (132 lines, 9 tests)
- `human_name_preservation_test.rb` (48 lines, 3 tests)
- `integration_test.rb` (21 lines, 6 tests)
- `machine_by_default_test.rb` (19 lines, 4 tests)
- `machine_errors_test.rb` (16 lines, 2 tests)
- `machine_initialization_compatibility_test.rb` (42 lines, 7 tests)
- `machine_multiple_test.rb` (15 lines, 1 test)
- `machine_with_callbacks_test.rb` (101 lines, 12 tests)
- `machine_with_dirty_attribute_and_custom_attributes_during_loopback_test.rb` (27 lines, 2 tests)
- `machine_with_dirty_attribute_and_state_events_test.rb` (25 lines, 2 tests)
- `machine_with_dirty_attributes_and_custom_attribute_test.rb` (33 lines, 3 tests)
- `machine_with_dirty_attributes_during_loopback_test.rb` (26 lines, 2 tests)
- `machine_with_dirty_attributes_test.rb` (32 lines, 3 tests)
- `machine_with_dynamic_initial_state_test.rb` (12 lines, 1 test)
- `machine_with_events_test.rb` (11 lines, 1 test)
- `machine_with_failed_after_callbacks_test.rb` (25 lines, 3 tests)

## Acceptance criteria

- [ ] The package exists, is published and parity-enrolled, and importing it registers the integration.
- [ ] A state block can declare validations that apply only in that state.
- [ ] `errors` holds upstream's messages in English, and an app's own translation overrides them.
- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
