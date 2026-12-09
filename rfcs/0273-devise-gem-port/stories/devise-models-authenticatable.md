---
title: "devise: port Devise::Models::Authenticatable"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-models
packages: ["devise"]
deps: [devise-mapping-and-models-dsl, devise-test-rails-app]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11285
claim: "2026-12-09T01:26:38Z"
assignee: "devise-encryptor-token-generator-and-sanitizers"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/models/authenticatable.rb` (302): `BLACKLIST_FOR_SERIALIZATION`,
`serializable_hash`, `inspect`, `active_for_authentication?`,
`send_devise_notification`, `ClassMethods#find_for_authentication`,
`find_first_by_auth_conditions`, `find_or_initialize_with_errors`, … .
RFC § Design 3 (async, `rbCallSuper`). Tests:
`test/models/authenticatable_test.rb` (50), `test/models/serializable_test.rb` (45).

## Acceptance criteria

- Ported; `serializable_hash` follows CLAUDE.md "Serialization's dual
  sync/async hash".
- Both tests pass.
