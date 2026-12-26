---
title: "Create @blazetrails/omniauth-auth0: TokenValidationError, JWTToken and Telemetry"
status: draft
updated: 2026-12-26
rfc: "0000-omniauth-auth0-gem-port"
cluster: auth0-strategy
packages: ["omniauth-auth0"]
deps:
  - omniauth-provider-shared-setup
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2 and 5. From `omniauth-auth0` at `v3.2.0`: `lib/omniauth/auth0/errors.rb`
(10 lines), `jwt_token.rb` (38), `telemetry.rb` (36), `lib/omniauth-auth0/version.rb`, and
the specs `jwt_token_spec.rb` (87) and `telemetry_spec.rb` (28). Open question 1 settles
what `telemetry` reports.

`jwt_token.rb:30` builds the audience with `File.join(domain_url, '/oauth/token')`, which
joins with exactly one slash.

## Acceptance criteria

- [ ] `packages/omniauth-auth0` exists, is registered everywhere `omniauth-oauth2` is, is
      enrolled in the parity gates, and has a README. Its `vendor/sources.ts` exclusions
      are gone.
- [ ] `JWTToken#jwtToken` signs with RS256 unless told otherwise. It sets `iss` and `sub`
      to the client id, `aud` to the token endpoint, a new `jti` each time, and an expiry
      60 seconds away.
- [ ] `telemetryEncoded` is URL-safe base64 JSON with the content open question 1 settles.
- [ ] Both specs pass.
- [ ] The validator and the strategy are recorded against their stories.
