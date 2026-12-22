---
title: "devise-security: port the test/dummy fixture app"
status: in-progress
updated: 2026-12-22
rfc: "0389-devise-security-gem-port"
cluster: security-tests
packages: ["devise-security"]
deps: ["devise-security-package-setup"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11715
claim: "2026-12-22T17:39:36Z"
assignee: "devise-security-test-dummy-app"
blocked-by: null
closed-reason: null
---

## Context

`test/dummy/**` (ActiveRecord arms only): models `User`, `CaptchaUser`,
`ParanoidVerificationUser`, `PasswordExpiredUser`, `SecurityQuestionUser`,
`Widget`, `ApplicationUserRecord`; `test/dummy/lib/shared_*.rb`; controllers
under `captcha/`, `overrides/`, `security_question/`; nine migrations;
`config/initializers/devise.rb` (13), `routes.rb` (15);
`test/support/integration_helpers.rb` (35); `test/orm/active_record.rb` (15).
Precedent `devise-test-rails-app`.

## Acceptance criteria

- [ ] Dummy app boots on the devise test-app boot; table and model names match
      upstream.
- [ ] Mongoid files left for the close-out's permanent rows.
