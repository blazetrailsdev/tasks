---
title: "devise: port Devise::Mapping and the Devise::Models DSL"
status: claimed
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-core
packages: ["devise"]
deps: [devise-module-config-and-orm]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: "2026-12-09T01:26:38Z"
assignee: "devise-encryptor-token-generator-and-sanitizers"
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
- Both tests ported and passing (they need the fixture models from
  `devise-test-rails-app`; add to `deps` if that lands first).
