---
title: "devise-security: port the Engine, Controllers::Helpers, routes and controller patches"
status: in-progress
updated: 2026-12-22
rfc: "0389-devise-security-gem-port"
cluster: security-web
packages: ["devise-security"]
deps: ["devise-security-config-add-module-and-compatibility"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11715
claim: "2026-12-22T17:39:23Z"
assignee: "devise-security-engine-helpers-routes-and-patches"
blocked-by: null
closed-reason: null
---

## Context

`rails.rb` (19), `controllers/helpers.rb` (131), `routes.rb` (17),
`patches.rb` (29), `patches/controller_captcha.rb` (20),
`patches/controller_security_question.rb` (22). RFC § Design 3 on
`Patches.apply` at `to_prepare` and the `defined?(valid_captcha?)` arm.

## Acceptance criteria

- [ ] `Patches.apply` includes each patch into devise's controllers under the
      same flags, idempotently across repeated `to_prepare` runs.
- [ ] `devise_password_expired` / `devise_verification_code` installed on
      actionpack's `Mapper` by `include()`.
- [ ] `test/controllers/test_captcha_controller.rb` (3) and
      `test_security_question_controller.rb` (3) ported and passing.
