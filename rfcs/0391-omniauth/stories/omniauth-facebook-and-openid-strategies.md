---
title: "omniauth-facebook-and-openid-strategies"
status: draft
updated: 2026-12-20
rfc: "0391-omniauth"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

devise's test app requires both strategy gems before configuring providers:
`vendor/devise/v5.0.4/test/rails_app/config/initializers/devise.rb:3-4`
(`require "omniauth-facebook"`, `require "omniauth-openid"`) and `:176-178`
(`config.omniauth :facebook, ...`, `:openid`, `:openid, name: 'google', ...`).
`Devise::OmniAuth::Config#strategy_class` (`packages/devise/lib/omniauth/config.ts`)
resolves `OmniAuth::Strategies::Facebook` / `OpenID`, and the `devise.omniauth`
initializer (`packages/devise/lib/trails.ts:73-91`) mounts them as middleware, so
without the strategies `StrategyNotFound` is raised at boot.
`packages/omniauth/lib/strategies/` has only `developer.ts`.

omniauth-facebook builds on omniauth-oauth2 (and the oauth2 gem); omniauth-openid
builds on rack-openid / ruby-openid.

## Acceptance criteria

- `OmniAuth::Strategies::Facebook` and `OmniAuth::Strategies::OpenID` exist, ported
  from their gems (vendored under `vendor/`), with their dependency gems ported or
  ruled out of scope by the operator.
- Unblocks `devise-test-app-initializer-omniauth-providers`.
