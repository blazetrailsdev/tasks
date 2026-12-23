---
title: "flipper: port the API request, params and feature specs"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-api
packages: ["flipper"]
deps: ["flipper-api-gates"]
deps-rfc: []
est-loc: 600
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

- `spec/flipper/api_spec.rb` (170 lines, 11 examples)
- `spec/flipper/api/action_spec.rb` (142 lines, 12 examples)
- `spec/flipper/api/json_params_spec.rb` (122 lines, 16 examples)
- `spec/flipper/api/v1/actions/feature_spec.rb` (274 lines, 15 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
