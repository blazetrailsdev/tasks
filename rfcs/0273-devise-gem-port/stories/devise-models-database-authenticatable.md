---
title: "devise: port Devise::Models::DatabaseAuthenticatable and its test"
status: ready
updated: 2026-12-03
rfc: "0273-devise-gem-port"
cluster: devise-models
packages: ["devise"]
deps: [devise-models-authenticatable, devise-encryptor-token-generator-and-sanitizers]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/models/database_authenticatable.rb` (204) and
`test/models/database_authenticatable_test.rb` (310).

## Acceptance criteria

- Ported; `update_with_password` / `destroy_with_password` async.
- Test file passes.
