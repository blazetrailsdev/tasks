---
title: "Port JWTValidator#verify and its ID token claim checks"
status: in-progress
updated: 2026-12-27
rfc: "0446-omniauth-auth0-gem-port"
cluster: auth0-strategy
packages: ["omniauth-auth0"]
deps:
  - omniauth-auth0-package-setup
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11938
claim: "2026-12-27T04:15:21Z"
assignee: "omniauth-auth0-jwt-validator"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2 and 4. `verify` and the claim checks in
`lib/omniauth/auth0/jwt_validator.rb` (`:60-74`, `:174-291` at `v3.2.0`), with
`jwt_validator_spec.rb:160-740`. The key lookup and signature check are already in the
package, from `omniauth-auth0-package-setup`.

`decode` turns off ruby-jwt's claim checks. `verify_claims` (`:174-189`) makes them, in a
fixed order that decides which message a bad token gives.

## Acceptance criteria

- [ ] **Signature first.** `verify` refuses a missing or malformed token, and one whose
      signature fails, before it reads any claim.
- [ ] **Issuer.** `iss` must equal the `issuer` option, or the domain, with its trailing
      slash.
- [ ] **Audience.** `aud`, as a string or an array, must name the client. With more than
      one audience, `azp` must be the client.
- [ ] **Expiry.** `exp` must be an integer and is checked with the leeway, 60 seconds by
      default. `iat` and `sub` must be present. With `max_age`, `auth_time` is checked too.
- [ ] **Nonce.** When a nonce was sent, a missing or different one is refused.
- [ ] **Organization.** A value that starts with `org_` is compared with `org_id`; any
      other is lowercased and compared with `org_name`.
- [ ] The checks run in the gem's order, and each raises `TokenValidationError` with the
      gem's message.
- [ ] Every example in the spec passes. One that differs under ruby-jwt 3 is recorded with
      its reason.
