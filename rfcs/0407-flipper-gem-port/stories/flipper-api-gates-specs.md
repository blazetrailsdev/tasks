---
title: "flipper: port the API percentage, actor and expression gate specs"
status: draft
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-api
packages: ["flipper"]
deps: ["flipper-api-gates"]
deps-rfc: []
est-loc: 550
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

- `spec/flipper/api/v1/actions/actors_gate_spec.rb` (160 lines, 16 examples)
- `spec/flipper/api/v1/actions/expression_gate_spec.rb` (183 lines, 17 examples)
- `spec/flipper/api/v1/actions/percentage_of_actors_gate_spec.rb` (163 lines, 20 examples)
- `spec/flipper/api/v1/actions/percentage_of_time_gate_spec.rb` (163 lines, 20 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
