---
title: "devise-passwordless: port the dummy app (models, routes, initializer, migrations)"
status: in-progress
updated: 2026-12-22
rfc: "0388-devise-passwordless-gem-port"
cluster: passwordless-tests
packages: ["devise-passwordless"]
deps: ["devise-passwordless-controllers-and-mailer"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11721
claim: "2026-12-22T16:35:01Z"
assignee: "devise-passwordless-f72a"
blocked-by: null
closed-reason: null
---

## Context

`spec/dummy_app_config/shared_source/all/**` less `spec/`: models
`PasswordlessUser`, `PasswordlessConfirmableUser`, `PasswordUser`,
`CombinedUser`; four controllers; `config/routes.rb` (44),
`config/initializers/devise.rb` (338), four migrations and `db/schema.rb` (71);
plus the `8.0` environment overlay. The gem's Rakefile assembles this onto a
`rails new` app; trails ports the result once. RFC § Design 5.

## Acceptance criteria

- [ ] One dummy app, built from `all` + `8.0`, boots on the devise test-app
      boot; model and table names match upstream.
- [ ] `spec/dummy_app_config/shared_source/all/spec/system/system_spec.rb`
      (1 example) ported and passing as the smoke test.
