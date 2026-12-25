---
title: "devise-two-factor: port the generator"
status: in-progress
updated: 2026-12-25
rfc: "0419-devise-two-factor-gem-port"
cluster: two-factor-app
packages: ["devise-two-factor"]
deps: ["devise-two-factor-authenticatable-strategy"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11831
claim: "2026-12-25T00:32:59Z"
assignee: "devise-two-factor-generator"
blocked-by: null
---

## Context

RFC § Design 4 and 10, and Open question 2.

`vendor/devise-two-factor/v6.4.1/lib/generators/devise_two_factor/devise_two_factor_generator.rb`
(75 lines): migration `:17-26`, Warden block `:28-36`, model edit `:38-60`. Upstream has
no test for it.

`packages/devise-invitable/lib/generators` and
`packages/devise-passwordless/lib/generators` edit the same two files. The model
contents trails writes are at `packages/devise/lib/generators/devise/orm-helpers.ts:16-25`.
`Generators.invoke` is at `packages/trailties/lib/generators.ts:169`.

## Acceptance criteria

- [ ] `trails generate devise-two-factor User` creates the migration with
      `otp_secret:string`, `consumed_timestep:integer` and
      `otp_required_for_login:boolean`.
- [ ] It adds the Warden block to `config/initializers/devise.ts`, for the right scope. The
      block is the same as the one in `devise-two-factor-test-app`.
- [ ] It adds `twoFactorAuthenticatable` to the model and removes
      `databaseAuthenticatable`. The result type-checks and its `devise()` call has no
      stray comma.
- [ ] Tests cover the model `devise` generates, a list on one line, the module as the
      first, middle, last and only entry, and a namespaced model.
- [ ] A test covers `databaseAuthenticatable` on a later line of the call, which the
      edit does not remove. If Open question 2 is answered as recommended, the generator
      prints a warning naming the file.
- [ ] After the generator and migration run in a new app with Devise, a user who needs a
      code cannot sign in without one.
- [ ] `needsAttrAccessible` is false in trails, and no `attrAccessible` line is written.
