---
title: "flipper: port the UI configuration, action and decorator specs"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-ui
packages: ["flipper"]
deps: ["flipper-ui-features"]
deps-rfc: []
est-loc: 530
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

- `spec/flipper/ui_spec.rb` (248 lines, 22 examples)
- `spec/flipper/ui/configuration_spec.rb` (229 lines, 37 examples)
- `spec/flipper/ui/action_spec.rb` (96 lines, 7 examples)
- `spec/flipper/ui/decorators/feature_spec.rb` (74 lines, 8 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
