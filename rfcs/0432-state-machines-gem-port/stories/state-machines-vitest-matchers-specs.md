---
title: "Specs for the Vitest matchers"
status: draft
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-tools
packages: ["vitest-matchers"]
deps: ["state-machines-vitest-matchers"]
deps-rfc: []
est-loc: 800
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Upstream marks five of these examples pending. They stay pending here, with its reason.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-rspec/v0.6.0/spec/matchers/events/`:

- `handle_event_spec.rb` (115 lines, 12 tests)
- `reject_event_spec.rb` (117 lines, 12 tests)

`vendor/state-machines-rspec/v0.6.0/spec/matchers/states/`:

- `have_state_spec.rb` (118 lines, 13 tests)
- `reject_state_spec.rb` (85 lines, 11 tests)

`vendor/state-machines-rspec/v0.6.0/spec/integration/`:

- `integration_spec.rb` (272 lines, 63 tests)

`vendor/state-machines-rspec/v0.6.0/spec/integration/models/`:

- `vehicle.rb` (89 lines)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
