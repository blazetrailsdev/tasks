---
title: "Functional specs: the other models and the newer callback API"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-functional-specs-vehicle", "state-machines-test-helper"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:22Z"
assignee: "state-machines-functional-specs-models"
blocked-by: null
closed-reason: null
---

## Context

End-to-end tests over the other shared models, and of callbacks declared on a transition.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/functional/`:

- `auto_shop_available_test.rb` (16 lines, 3 tests)
- `auto_shop_busy_test.rb` (20 lines, 4 tests)
- `car_backing_up_test.rb` (35 lines, 9 tests)
- `car_test.rb` (37 lines, 10 tests)
- `driver_default_nonstandard_test.rb` (11 lines, 1 test)
- `hybrid_car_test.rb` (53 lines, 7 tests)
- `modern_callback_api_test.rb` (202 lines, 6 tests)
- `motorcycle_test.rb` (41 lines, 10 tests)
- `starfleet_ship_test.rb` (116 lines, 21 tests)
- `thread_storage_test.rb` (17 lines, 1 test)
- `traffic_light_caution_test.rb` (14 lines, 2 tests)
- `traffic_light_proceed_test.rb` (14 lines, 2 tests)
- `traffic_light_stop_test.rb` (21 lines, 4 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
