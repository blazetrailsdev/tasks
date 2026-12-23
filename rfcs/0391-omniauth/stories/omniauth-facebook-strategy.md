---
title: "omniauth-facebook-strategy"
status: draft
updated: 2026-12-21
rfc: "0391-omniauth"
cluster: null
packages: []
deps:
  - omniauth-oauth2-callback-phase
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
(`require "omniauth-facebook"`, `require "omniauth-openid"`) and `:176`
(`config.omniauth :facebook, ...`). The OpenID half (`:177-178`) moved to RFC
`0000-omniauth-openid-via-npm` (story `omniauth-openid-strategy`).
`Devise::OmniAuth::Config#strategy_class` (`packages/devise/lib/omniauth/config.ts`)
resolves `OmniAuth::Strategies::Facebook`, and the `devise.omniauth`
initializer (`packages/devise/lib/trails.ts:73-91`) mounts them as middleware, so
without the strategies `StrategyNotFound` is raised at boot.
`packages/omniauth/lib/strategies/` has only `developer.ts`.

omniauth-facebook builds on omniauth-oauth2 (and the oauth2 gem).

Both are ported by the `omniauth-oauth2-gem-port` RFC, and this story depends on its
`omniauth-oauth2-strategy`. The omniauth-facebook 11.0.0 gem ships its tests: 243
library lines and 698 test lines, so measure it against the LOC ceiling and split it
if needed.

## Acceptance criteria

- `OmniAuth::Strategies::Facebook` exists, ported
  from its gem (vendored under `vendor/`), with its dependency gems ported or
  ruled out of scope by the operator.
- Unblocks `devise-test-app-initializer-omniauth-providers`.
