---
title: "flipper: port the API features spec"
status: draft
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-api
packages: ["flipper"]
deps: ["flipper-api-features"]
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

- `spec/flipper/api/v1/actions/features_spec.rb` (550 lines, 57 examples)
- `spec/flipper/api/v1/actions/actors_spec.rb` (164 lines, 23 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
