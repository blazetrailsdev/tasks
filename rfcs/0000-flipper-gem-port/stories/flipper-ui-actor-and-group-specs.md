---
title: "flipper: port the UI actor and group gate specs"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-ui
packages: ["flipper"]
deps: ["flipper-ui-feature-page"]
deps-rfc: []
est-loc: 360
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

- `spec/flipper/ui/actions/actors_gate_spec.rb` (248 lines, 22 examples)
- `spec/flipper/ui/actions/groups_gate_spec.rb` (199 lines, 18 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
