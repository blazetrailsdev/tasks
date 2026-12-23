---
title: "flipper: port the UI feature page specs"
status: draft
updated: 2026-12-22
rfc: "0407-flipper-gem-port"
cluster: flipper-ui
packages: ["flipper"]
deps: ["flipper-ui-feature-page"]
deps-rfc: []
est-loc: 510
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Specs only.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/ui/actions/feature_spec.rb` (288 lines, 28 examples)
- `spec/flipper/ui/actions/boolean_gate_spec.rb` (156 lines, 15 examples)
- `spec/flipper/ui/actions/percentage_of_actors_gate_spec.rb` (83 lines, 8 examples)
- `spec/flipper/ui/actions/percentage_of_time_gate_spec.rb` (83 lines, 8 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
