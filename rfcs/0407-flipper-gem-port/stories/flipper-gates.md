---
title: "flipper: port the gates, GateValues and FeatureCheckContext"
status: in-progress
updated: 2026-12-29
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-expression", "flipper-types-and-actors"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#12019
claim: "2026-12-29T15:08:38Z"
assignee: "flipper-gates"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 3 and 7. The expression and group gates are async; the other
gates are not.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/gate.rb` (63 lines)
- `lib/flipper/gate_values.rb` (33 lines)
- `lib/flipper/feature_check_context.rb` (66 lines)
- `lib/flipper/gates/actor.rb` (45 lines)
- `lib/flipper/gates/boolean.rb` (44 lines)
- `lib/flipper/gates/expression.rb` (90 lines)
- `lib/flipper/gates/group.rb` (44 lines)
- `lib/flipper/gates/percentage_of_actors.rb` (60 lines)
- `lib/flipper/gates/percentage_of_time.rb` (37 lines)
- `spec/flipper/gate_spec.rb` (33 lines, 1 example)
- `spec/flipper/gate_values_spec.rb` (103 lines, 34 examples)
- `spec/flipper/feature_check_context_spec.rb` (65 lines, 9 examples)
- `spec/flipper/gates/actor_spec.rb` (39 lines, 4 examples)
- `spec/flipper/gates/boolean_spec.rb` (74 lines, 10 examples)
- `spec/flipper/gates/percentage_of_time_spec.rb` (47 lines, 3 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] `open?` awaits actors in order and stops at the first match.
