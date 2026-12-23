---
title: "Port OmniAuth::Strategies::OAuth2 as @blazetrails/omniauth-oauth2"
status: in-progress
updated: 2026-12-23
rfc: "0413-omniauth-oauth2-gem-port"
cluster: oa2-strategy
packages: ["omniauth-oauth2"]
deps:
  - oauth2-token-requests-and-auth-code
deps-rfc: []
est-loc: 800
priority: null
pr: trails#11761
claim: "2026-12-23T12:39:16Z"
assignee: "oauth2-and-omniauth-oauth2-rfc-is-writte-bae8"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 5. `lib/omniauth/strategies/oauth2.rb` (180 code lines) and its spec
(737). This story takes the package, the options, `client`, PKCE and the request
phase; `omniauth-oauth2-callback-phase` takes the rest. The hooks both need are in
`packages/omniauth/lib/strategy/sign-ins.ts`. The source is already vendored, with
`compareApi` and `compareTests` off in `vendor/sources.ts`.

## Acceptance criteria

- [ ] `packages/omniauth-oauth2` exists and is enrolled in CI and the parity
      gates, and the two exclusions in `vendor/sources.ts` are gone.
- [ ] The request phase stores the state and the PKCE verifier, and the matching
      examples pass.
- [ ] What the callback phase still misses is recorded against
      `omniauth-oauth2-callback-phase`.
- [ ] The package has a README.
