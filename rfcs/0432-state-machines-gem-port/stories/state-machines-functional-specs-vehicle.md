---
title: "Functional specs: Vehicle and the shared models"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers", "state-machines-test-helper"]
deps-rfc: []
est-loc: 810
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:17Z"
assignee: "state-machines-functional-specs-vehicle"
blocked-by: null
closed-reason: null
---

## Context

End-to-end tests over the `Vehicle` model, and every shared model under `test/files`. The
models are a good first check of how the DSL reads in TypeScript.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/files/`:

- `switch.rb` (13 lines)

`vendor/state-machines/v0.306.0/test/files/integrations/`:

- `vehicle.rb` (6 lines)

`vendor/state-machines/v0.306.0/test/files/models/`:

- `auto_shop.rb` (23 lines)
- `car.rb` (17 lines)
- `driver.rb` (11 lines)
- `hybrid_car.rb` (45 lines)
- `model_base.rb` (6 lines)
- `motorcycle.rb` (12 lines)
- `starfleet_ship.rb` (168 lines)
- `thread_storage.rb` (30 lines)
- `traffic_light.rb` (39 lines)
- `vehicle.rb` (94 lines)

`vendor/state-machines/v0.306.0/test/functional/`:

- `vehicle_callbacks_test.rb` (56 lines, 10 tests)
- `vehicle_first_gear_test.rb` (33 lines, 8 tests)
- `vehicle_idling_test.rb` (46 lines, 11 tests)
- `vehicle_locked_test.rb` (24 lines, 4 tests)
- `vehicle_parked_test.rb` (38 lines, 10 tests)
- `vehicle_repaired_test.rb` (17 lines, 2 tests)
- `vehicle_second_gear_test.rb` (33 lines, 8 tests)
- `vehicle_stalled_test.rb` (51 lines, 13 tests)
- `vehicle_test.rb` (16 lines, 3 tests)
- `vehicle_third_gear_test.rb` (33 lines, 8 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
