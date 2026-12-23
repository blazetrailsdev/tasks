---
title: "Port the callback phase of OmniAuth::Strategies::OAuth2"
status: in-progress
updated: 2026-12-23
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-strategy
packages: ["omniauth-oauth2"]
deps: ["omniauth-oauth2-strategy"]
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11761
claim: "2026-12-23T12:39:16Z"
assignee: "oauth2-and-omniauth-oauth2-rfc-is-writte-bae8"
blocked-by: null
closed-reason: null
---

## Context

Split out of RFC 0413 by `oauth2-vendor-sources`, which measured the test suites. `vendor/omniauth-oauth2/v1.10.2/lib/omniauth/strategies/oauth2.rb` has 180 code lines and its spec 737, so
`omniauth-oauth2-strategy` keeps the package, options, `client`, PKCE and request
phase. This story ports `callback_phase`, the state check, `build_access_token`,
`CallbackError` and their examples.

## Acceptance criteria

- [ ] A callback whose `state` is missing or wrong fails with `csrf_detected` unless `provider_ignores_state` is set.
- [ ] Several sign-ins in progress at once each keep their own state, redirect URI and PKCE verifier, up to `MAX_STORED_SIGN_INS`.
- [ ] A sign-in against a local HTTP provider passes with PKCE on, for a JSON and a form-encoded token response.
- [ ] A subclass can define its own `uid`, `info` and `extra`; the README shows one.
