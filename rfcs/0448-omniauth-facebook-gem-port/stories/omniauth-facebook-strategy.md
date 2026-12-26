---
title: "omniauth-facebook-strategy"
status: draft
updated: 2026-12-21
rfc: "0448-omniauth-facebook-gem-port"
cluster: null
packages: []
deps:
  - omniauth-oauth2-callback-phase
  - omniauth-facebook-signed-request
deps-rfc: []
est-loc: 850
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The `omniauth-facebook-gem-port` RFC holds the design. This story moves there with
`tasks rehome` once that RFC has its number.

Devise's test app requires `omniauth-facebook` and configures a `:facebook` provider
(`vendor/devise/v5.0.4/test/rails_app/config/initializers/devise.rb:3`, `:176`).
`Devise::OmniAuth::Config#strategyClass` (`packages/devise/lib/omniauth/config.ts:49-71`)
raises `StrategyNotFound` without the strategy. The OpenID half landed in RFC 0399.

The source is `lib/omniauth/strategies/facebook.rb` (183 lines at `v11.0.0`), with
`test/strategy_test.rb` and `test/support/shared_examples.rb`. The package and
`SignedRequest` come from `omniauth-facebook-signed-request`.

`with_authorization_code!` (`:134-154`) sets `provider_ignores_state` and the `code`
parameter for one callback and puts both back in an `ensure`. In trails the callback is
async, so the restore has to wait for it.

## Acceptance criteria

- [ ] `provider("facebook", id, secret)` and Devise's `strategyClass()` resolve
      `OmniAuth::Strategies::Facebook`, and the manual block on
      `devise-test-app-initializer-omniauth-providers` is lifted.
- [ ] **State.** With a `code` parameter, a callback whose `state` is missing or wrong
      fails with `csrf-detected`, even when a valid signed request cookie is present.
- [ ] The state check is off only for a code read from a cookie whose signature is valid.
      It is on again afterwards, also when the callback fails.
- [ ] A cookie with a bad signature, or no cookie and no `code`, fails with
      `no-authorization-code`. A cookie with another algorithm fails with
      `unknown-signature-algorithm`. No token request is made in either case.
- [ ] Every profile request carries the right `appsecret_proof`.
- [ ] A sign-in passes against the shared local HTTP provider, once with a `code` and once
      with a signed cookie.
- [ ] All 76 of the gem's tests match, and both parity reports are at 100%.
