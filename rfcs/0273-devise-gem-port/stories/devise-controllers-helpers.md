---
title: "devise: port Devise::Controllers::Helpers and SignInOut"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-controllers
packages: ["devise"]
deps: [devise-railtie-and-warden-mount]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11292
claim: "2026-12-09T13:51:28Z"
assignee: "devise-routes"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/controllers/helpers.rb` (295; `define_helpers` per mapping
generates `authenticate_user!`, `current_user`, `user_signed_in?`,
`user_session`), `sign_in_out.rb` (106). Test
`test/controllers/helpers_test.rb` (338).

`test/controllers/helpers_test.rb` moved to
`devise-controllers-helpers-and-url-helpers-tests`: it is a
`Devise::ControllerTestCase` test, which sits on `Devise::Test::ControllerHelpers`
(`devise-test-helpers`), and that story depends on this one.

## Acceptance criteria

- Both modules ported; generated helpers use Node casing
  (follow `docs/ruby-ts-conventions.md` for `!`
  and `?`).
- The modules are covered by `packages/devise/test/controllers/helpers.trails.test.ts`.
