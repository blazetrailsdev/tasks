---
title: "devise: port Devise::Controllers::Helpers and SignInOut"
status: draft
updated: 2026-12-02
rfc: "0273-devise-gem-port"
cluster: devise-controllers
packages: ["devise"]
deps: [devise-railtie-and-warden-mount]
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

`vendor/devise/v5.0.4/lib/devise/controllers/helpers.rb` (295; `define_helpers` per mapping
generates `authenticate_user!`, `current_user`, `user_signed_in?`,
`user_session`), `sign_in_out.rb` (106). Test
`test/controllers/helpers_test.rb` (338).

## Acceptance criteria

- Both modules ported; generated helpers use Node casing
  (follow `docs/ruby-ts-conventions.md` for `!`
  and `?`).
- Test passes.
