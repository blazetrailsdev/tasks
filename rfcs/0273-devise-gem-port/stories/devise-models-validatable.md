---
title: "devise: port Devise::Models::Validatable and its test"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-models
packages: ["devise"]
deps: [devise-models-authenticatable]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11285
claim: "2026-12-09T01:26:38Z"
assignee: "devise-encryptor-token-generator-and-sanitizers"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/models/validatable.rb` (70; `assert_validations_api!`,
`validates_*` installed in `included`), `test/models/validatable_test.rb` (124).

## Acceptance criteria

- Ported; test passes (validations awaited).
