---
title: "flipper: port the expression and group gate specs"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-dsl-and-entry"]
deps-rfc: []
est-loc: 360
priority: null
pr: trails#12062
claim: "2026-12-30T03:41:17Z"
assignee: "flipper-entry-and-dsl-specs"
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
