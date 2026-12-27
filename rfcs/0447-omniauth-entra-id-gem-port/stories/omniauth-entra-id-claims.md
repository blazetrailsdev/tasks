---
title: "Port Entra ID's claim checks, user id and auth hash"
status: in-progress
updated: 2026-12-27
rfc: "0447-omniauth-entra-id-gem-port"
cluster: entra-strategy
packages: ["omniauth-entra-id"]
deps:
  - omniauth-entra-id-strategy
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11923
claim: "2026-12-27T04:23:03Z"
assignee: "omniauth-entra-id-claims"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2 and 5. `lib/omniauth/strategies/entra_id.rb:94-136` and `:152-204` at
`ba24e3d4`, and `spec/omniauth/strategies/entra_id_spec.rb:497-869`.

`JWT::Claims.verify_payload!` is `Claims.verifyPayloadBang`
(`packages/jwt/lib/claims.ts:8-10`). When the ID token is missing or cannot be decoded, the
gem goes on with `{}`, and the `aud` check then raises. trails does the same:
`verifyPayloadBang({}, { aud: "id" })` raises `InvalidAudError`.

The two `rescue StandardError` blocks (`:154-158`, `:193-197`) cover only the decode, not
the checks.

## Acceptance criteria

- [ ] **Audience.** A token for another client, or none at all, fails the sign-in.
- [ ] **Expiry and not-before.** Both are checked with `jwtLeeway`, 60 seconds by default.
- [ ] **Issuer.** A tenant id must match the token's issuer, and `consumers` is checked
      against Microsoft's fixed tenant id. The check is skipped for `common`, `adfs` and no
      tenant, and for nothing else.
- [ ] `uid` is `tid` followed by `oid`. It is `oid` alone with `ignoreTid`, or when `tid`
      is missing.
- [ ] Claims from a JWT access token are merged over the ID token's after the checks. An
      opaque access token is ignored.
- [ ] Through the mounted middleware, a token with a wrong audience or issuer, or an
      expired one, fails the sign-in and does not reach the app.
- [ ] The spec examples in the range above pass.
