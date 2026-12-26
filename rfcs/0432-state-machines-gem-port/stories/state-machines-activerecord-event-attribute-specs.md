---
title: "Active Record: events queued in an attribute"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-activerecord
packages: ["state-machines-activerecord"]
deps: ["state-machines-activerecord-base"]
deps-rfc: []
est-loc: 660
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:24Z"
assignee: "state-machines-activerecord-event-attribute-specs"
blocked-by: null
closed-reason: null
---

## Context

A form sets `vehicle.stateEvent = "ignite"`, and the next `save` runs the event. It also
works for a record saved through an association.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-activerecord/v0.305.0/test/`:

- `machine_with_event_attributes_on_autosave_test.rb` (40 lines, 2 tests)
- `machine_with_event_attributes_on_custom_action_test.rb` (33 lines, 4 tests)
- `machine_with_event_attributes_on_save_bang_test.rb` (72 lines, 10 tests)
- `machine_with_event_attributes_on_save_test.rb` (198 lines, 23 tests)
- `machine_with_event_attributes_on_validation_test.rb` (114 lines, 13 tests)
- `machine_with_event_attributes_validated_then_saved_test.rb` (95 lines, 7 tests)
- `machine_with_nested_attribute_event_test.rb` (70 lines, 5 tests)
- `machine_with_transition_matcher_test.rb` (43 lines, 4 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
