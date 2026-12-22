---
title: "devise-security: port PasswordExpired and ParanoidVerificationCode controllers, views and locales"
status: in-progress
updated: 2026-12-22
rfc: "0389-devise-security-gem-port"
cluster: security-web
packages: ["devise-security"]
deps:
  [
    "devise-security-engine-helpers-routes-and-patches",
    "devise-security-password-expirable-and-archivable",
    "devise-security-paranoid-verification-and-security-questionable",
  ]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11715
claim: "2026-12-22T17:39:27Z"
assignee: "devise-security-controllers-views-and-locales"
blocked-by: null
closed-reason: null
---

## Context

`app/controllers/devise/password_expired_controller.rb` (72),
`paranoid_verification_code_controller.rb` (58), their two `show.html.erb`
views, and `config/locales/*.yml` (18). Views as `.tse`, locales as `.ts`
modules loaded through the engine's `config/locales` path, as devise does.

## Acceptance criteria

- [ ] Both controllers, both views and all 18 locales ported.
- [ ] `test/controllers/test_password_expired_controller.rb` (11),
      `test_paranoid_verification_code_controller.rb` (9) and
      `test/i18n_test.rb` (2) ported and passing.
