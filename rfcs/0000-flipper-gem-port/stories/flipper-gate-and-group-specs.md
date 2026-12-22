---
title: "flipper: port the expression and group gate specs"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-dsl-and-entry"]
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

These register groups on `Flipper`, so they follow the entry module.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/gates/expression_spec.rb` (253 lines, 37 examples)
- `spec/flipper/gates/group_spec.rb` (62 lines, 6 examples)
- `spec/flipper/types/group_spec.rb` (112 lines, 13 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
