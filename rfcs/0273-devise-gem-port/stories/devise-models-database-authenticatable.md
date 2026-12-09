---
title: "devise: port Devise::Models::DatabaseAuthenticatable and its test"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-models
packages: ["devise"]
deps:
  - devise-models-authenticatable
  - devise-encryptor-token-generator-and-sanitizers
  - devise-model-tests-on-the-real-mailer
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11285
claim: "2026-12-09T01:26:38Z"
assignee: "devise-encryptor-token-generator-and-sanitizers"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/models/database_authenticatable.rb` (204) and
`test/models/database_authenticatable_test.rb` (310).

## Acceptance criteria

- Ported; `update_with_password` / `destroy_with_password` async.
- Test file passes.
