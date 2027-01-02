---
title: "flipper: port the API gate actions"
status: ready
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-api
packages: ["flipper"]
deps: ["flipper-api-params-and-action", "flipper-api-features"]
deps-rfc: []
est-loc: 440
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

One action per gate.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/api/v1/actions/actors_gate.rb` (44 lines)
- `lib/flipper/api/v1/actions/boolean_gate.rb` (30 lines)
- `lib/flipper/api/v1/actions/expression_gate.rb` (43 lines)
- `lib/flipper/api/v1/actions/groups_gate.rb` (54 lines)
- `lib/flipper/api/v1/actions/percentage_of_actors_gate.rb` (52 lines)
- `lib/flipper/api/v1/actions/percentage_of_time_gate.rb` (53 lines)
- `spec/flipper/api/v1/actions/boolean_gate_spec.rb` (54 lines, 6 examples)
- `spec/flipper/api/v1/actions/groups_gate_spec.rb` (194 lines, 18 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] `packages/flipper/lib/api/middleware.ts` adds the six gate actions ahead of
      `ClearFeature`, and the ported but unregistered `Feature` between `Actors` and
      `Features`, as `lib/flipper/api/middleware.rb:18-28` does. `Feature`'s `.*` route
      also matches the gate URLs, so it cannot be added before them.
