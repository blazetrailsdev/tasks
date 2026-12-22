---
title: "devise-security: port PasswordComplexityValidator and Models::SecureValidatable"
status: in-progress
updated: 2026-12-22
rfc: "0389-devise-security-gem-port"
cluster: security-models
packages: ["devise-security"]
deps: ["devise-security-config-add-module-and-compatibility", "rails-email-validator-gem-port"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11715
claim: "2026-12-22T17:39:06Z"
assignee: "devise-security-password-complexity-and-secure-validatable"
blocked-by: null
closed-reason: null
---

## Context

`validators/password_complexity_validator.rb` (62),
`models/secure_validatable.rb` (159). The email arm uses `EmailValidator` from
`@blazetrails/rails-email-validator` (RFC Open question 1).

## Acceptance criteria

- [ ] Both ported; `password_complexity_validator` accepts a class or a
      string, resolved as Rails does (`classify.constantize`, `:66`) through
      `constGet`.
- [ ] `test/test_complexity_validator.rb` (32),
      `test/test_secure_validatable.rb` (23) and
      `test/test_secure_validatable_overrides.rb` (10) ported and passing.
