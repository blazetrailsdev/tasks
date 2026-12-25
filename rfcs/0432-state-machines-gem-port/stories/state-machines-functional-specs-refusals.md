---
title: "Functional specs: refusal reasons, guard arguments and unsaved vehicles"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-functional-specs-vehicle", "state-machines-test-helper"]
deps-rfc: []
est-loc: 740
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:20Z"
assignee: "state-machines-functional-specs-refusals"
blocked-by: null
closed-reason: null
---

## Context

End-to-end tests of why an event was refused, of arguments passed to guards, and the rest of the `Vehicle` suite.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/functional/`:

- `refusal_reasons_test.rb` (460 lines, 50 tests)
- `event_guard_arguments_integration_test.rb` (72 lines, 4 tests)
- `vehicle_unsaved_test.rb` (142 lines, 38 tests)
- `vehicle_with_event_attributes_test.rb` (25 lines, 4 tests)
- `vehicle_with_parallel_events_test.rb` (44 lines, 6 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
