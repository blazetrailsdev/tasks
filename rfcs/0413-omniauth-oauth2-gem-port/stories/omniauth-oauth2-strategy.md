---
title: "Port OmniAuth::Strategies::OAuth2 as @blazetrails/omniauth-oauth2"
status: ready
updated: 2026-12-23
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-strategy
packages: ["omniauth-oauth2"]
deps:
  - oauth2-token-requests-and-auth-code
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 5. `lib/omniauth/strategies/oauth2.rb` (258 lines) and its spec. The
hooks it needs are in `packages/omniauth/lib/strategy/sign-ins.ts`.

## Acceptance criteria

- [ ] `packages/omniauth-oauth2` exists and is enrolled in CI and the parity
      gates. `parity:api` is 100%.
- [ ] A callback whose `state` is missing or wrong fails with `csrf_detected`
      unless `provider_ignores_state` is set.
- [ ] Several sign-ins in progress at once each keep their own state, redirect URI
      and PKCE verifier, up to `MAX_STORED_SIGN_INS`.
- [ ] A sign-in against a local HTTP provider passes with PKCE on, for a JSON and
      a form-encoded token response.
- [ ] A subclass can define its own `uid`, `info` and `extra`, as the provider
      gems do.
- [ ] The package has a README that shows a provider subclass.
