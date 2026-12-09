---
title: "devise: port Devise::Mapping and the Devise::Models DSL"
status: done
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-core
packages: ["devise"]
deps: [devise-module-config-and-orm]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11285
claim: "2026-12-09T13:09:06Z"
assignee: "devise-hooks-proxy-delegates-request-to-warden"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/mapping.rb` (178) and `lib/devise/models.rb` (122:
`devise`, `devise_modules_hook!`, `Models.config`, `check_fields!`,
`MissingAttribute`). RFC § Design 3 for how concerns are included.
Tests: `test/mapping_test.rb` (136), `test/models_test.rb` (155).

## Acceptance criteria

- Both files ported; `Models.config` defines per-option class accessors
  under the Rails names without `class_eval` strings.
- `test/models_test.rb` ported and passing against the fixture models.
  `test/mapping_test.rb` is owned by `devise-routes-test`: it reads mappings
  only `devise_for` creates, and `devise-routes` depends on this story.
