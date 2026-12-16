---
title: "devise-passwordless: port the dummy app and its system specs"
status: draft
updated: 2026-12-16
rfc: "0000-devise-passwordless-gem-port"
cluster: passwordless-tests
packages: []
deps: ["devise-passwordless-controllers-and-mailer"]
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

`spec/dummy_app_config/shared_source/all/**`: models `PasswordlessUser`,
`PasswordlessConfirmableUser`, `PasswordUser`, `CombinedUser`; four
controllers; `config/routes.rb` (44), `config/initializers/devise.rb` (338),
four migrations and `db/schema.rb` (71); the system specs under
`spec/system/**` (19 examples plus
`shared/shared_passwordless_sign_in_examples.rb`, 324 lines). Plus the `8.0`
environment overlay. RFC § Design 5.

## Acceptance criteria

- [ ] One dummy app, built from `all` + `8.0`, boots on the devise test-app boot.
- [ ] The 19 system examples run on Vitest + Playwright and pass; shared
      examples become a shared function, their example names kept.
