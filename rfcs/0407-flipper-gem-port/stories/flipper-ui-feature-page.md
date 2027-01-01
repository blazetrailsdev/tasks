---
title: "flipper: port the UI feature page and gate actions"
status: ready
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-ui
packages: ["flipper"]
deps: ["flipper-ui-features"]
deps-rfc: []
est-loc: 580
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`feature.erb` is the largest view (334 lines).

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/ui/actions/actors_gate.rb` (61 lines)
- `lib/flipper/ui/actions/boolean_gate.rb` (33 lines)
- `lib/flipper/ui/actions/feature.rb` (40 lines)
- `lib/flipper/ui/actions/groups_gate.rb` (47 lines)
- `lib/flipper/ui/actions/percentage_of_actors_gate.rb` (32 lines)
- `lib/flipper/ui/actions/percentage_of_time_gate.rb` (32 lines)
- `lib/flipper/ui/views/add_actor.erb` (24 lines)
- `lib/flipper/ui/views/add_group.erb` (34 lines)
- `lib/flipper/ui/views/disable_fully_enable.erb` (3 lines)
- `lib/flipper/ui/views/feature.erb` (334 lines)
- `lib/flipper/ui/views/feature_removal_disabled.erb` (3 lines)

## Acceptance criteria

- [ ] Every file above ported.
- [ ] `packages/flipper/lib/ui/middleware.ts` adds `ActorsGate`, `GroupsGate`,
      `BooleanGate`, `PercentageOfTimeGate`, `PercentageOfActorsGate` and `Feature` to its
      action collection, between `AddFeature` and `Features`, as
      `lib/flipper/ui/middleware.rb:29-46` does. The first match wins.
- [ ] A reviewer has driven the page in a browser: enable and disable each
      gate, delete a feature, and read-only mode.
