---
title: "flipper: port the UI configuration, action and decorator specs"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-ui
packages: ["flipper"]
deps: ["flipper-ui-feature-page"]
deps-rfc: []
est-loc: 540
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Specs only. Some examples open a single feature's page, so this follows it.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/ui_spec.rb` (248 lines, 22 examples)
- `spec/flipper/ui/configuration_spec.rb` (229 lines, 37 examples)
- `spec/flipper/ui/action_spec.rb` (96 lines, 7 examples)
- `spec/flipper/ui/decorators/feature_spec.rb` (74 lines, 8 examples)
- `spec/support/actor_names.yml` (1 lines)
- `spec/support/descriptions.yml` (1 lines)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
- [ ] The default-value example for `version_check_enabled`
      (`configuration_spec.rb:77-79`) expects `false` and keeps its upstream
      name, with a comment citing the ruling on RFC Open question 4 (or stays
      as upstream, if the operator keeps the check on).
