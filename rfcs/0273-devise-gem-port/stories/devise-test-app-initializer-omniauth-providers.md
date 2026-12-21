---
title: "devise-test-app-initializer-omniauth-providers"
status: blocked
updated: 2026-12-21
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps:
  - devise-omniauth
  - omniauth-facebook-strategy
  - omniauth-openid-strategy
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-20T21:16:21Z"
assignee: "devise-omniauth"
blocked-by: "needs omniauth-facebook-strategy (OmniAuth::Strategies::Facebook unported; the test-app initializer requires omniauth-facebook). The OpenID half is covered by omniauth-openid-strategy."
closed-reason: null
---

## Context

The test app's initializer, `packages/devise/test/trails-app/config/initializers/devise.ts`,
mirrors `vendor/devise/v5.0.4/test/rails_app/config/initializers/devise.rb` except for
its three `config.omniauth` calls (`:facebook, 'APP_ID', 'APP_SECRET', scope: 'email,offline_access'`;
`:openid`; `:openid, name: 'google', identifier: 'https://www.google.com/accounts/o8/id'`).
`Devise.omniauth` (`vendor/devise/v5.0.4/lib/devise.rb`) builds a `Devise::OmniAuth::Config`,
which needs the `devise/omniauth` port (story `devise-omniauth`, blocked on the OmniAuth
ruling) and the `omniauth-facebook` / `omniauth-openid` strategies.

## Acceptance criteria

- The initializer makes the three `config.omniauth` calls at their Ruby positions.
- The routes, omniauthable model and `Devise.omniauthProviders` tests that read those
  providers run against them.
