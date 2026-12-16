---
title: "devise-security: port PasswordComplexityValidator and Models::SecureValidatable"
status: draft
updated: 2026-12-16
rfc: "0000-devise-security-gem-port"
cluster: security-models
packages: ["devise-security"]
deps: ["devise-security-config-add-module-and-compatibility"]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`validators/password_complexity_validator.rb` (62),
`models/secure_validatable.rb` (159). The email arm needs an
`EmailValidator` (RFC Open question 1); if that is not settled when this
story starts, file the validator as its own story and block on it.

## Acceptance criteria

- [ ] Both ported; `password_complexity_validator` accepts a class or a
      string, resolved as Rails does (`classify.constantize`, `:66`) through
      `constGet`.
- [ ] `test/test_complexity_validator.rb` (32),
      `test/test_secure_validatable.rb` (23) and
      `test/test_secure_validatable_overrides.rb` (10) ported and passing.
