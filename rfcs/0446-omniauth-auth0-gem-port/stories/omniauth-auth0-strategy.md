---
title: "Port OmniAuth::Strategies::Auth0"
status: in-progress
updated: 2026-12-27
rfc: "0446-omniauth-auth0-gem-port"
cluster: auth0-strategy
packages: ["omniauth-auth0"]
deps:
  - omniauth-auth0-jwt-validator
deps-rfc: []
est-loc: 900
priority: null
pr: trails#11938
claim: "2026-12-27T04:15:30Z"
assignee: "omniauth-auth0-strategy"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2. `lib/omniauth/strategies/auth0.rb` (207 lines at `v3.2.0`) and its spec
(679 lines, 587 of code).

- `authorize_params` (`:90-105`) saves the parameters, with the nonce and leeway, in the
  session as a plain Hash. `credentials` (`:44-69`) reads them back, deletes them, and
  runs the validator when the requested scope includes `openid`.
- `build_access_token` (`:107-111`) puts the telemetry header in `token_params[:headers]`.
  `OAuth2::Client` moves `headers` out of the token parameters
  (`packages/oauth2/lib/client.ts`, `parseSnakyParamsHeaders`).
- `client` (`:29-37`) writes to nested options on each call. The strategy is copied for
  each request (`packages/omniauth/lib/strategy.ts`, `call`), and with async code two
  sign-ins can overlap.

The session read, the delete and the validator call all have to be awaited.

## Acceptance criteria

- [ ] `provider("auth0", id, secret, domain)` resolves the strategy.
- [ ] **State.** A callback whose `state` is missing or wrong fails with `csrf-detected`.
- [ ] **ID token claims, end to end.** Through the mounted middleware, with a real request
      phase and a cookie session, a callback whose ID token has a wrong `iss`, `aud`, `nonce`
      or organization, or is expired, fails with `token-validation-error` and does not
      reach the app. One test per claim. Each test fails if the validator call is removed.
- [ ] With an `openid` scope, a token response with no ID token fails the sign-in.
- [ ] The stored parameters are used once and are gone from the session afterwards.
- [ ] A missing client id, secret, domain or signing key fails before any redirect, with
      the gem's key in kebab-case.
- [ ] With a signing key, the token request carries `client_assertion` and no secret.
- [ ] Two overlapping sign-ins do not share token parameters.
- [ ] The whole spec passes, and both parity reports are at 100%.
