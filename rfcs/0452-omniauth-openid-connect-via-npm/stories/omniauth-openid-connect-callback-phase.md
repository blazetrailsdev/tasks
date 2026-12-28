---
title: "Port the omniauth_openid_connect callback: the code and id_token flows, ID token verification and the auth hash"
status: in-progress
updated: 2026-12-28
rfc: "0452-omniauth-openid-connect-via-npm"
cluster: oidc-strategy
packages: ["omniauth-openid-connect"]
deps:
  - omniauth-openid-connect-request-phase
  - omniauth-provider-shared-setup
deps-rfc: []
est-loc: 950
priority: null
pr: trails#11974
claim: "2026-12-28T02:57:02Z"
assignee: "0452-omniauth-openid-connect"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 6.3 and 8, and open question 1. Port the rest of
`lib/omniauth/strategies/openid_connect.rb`: `uid`, `info`, `extra` and `credentials` `:75-106`,
`callback_phase` `:122-156`, `authorization_code` `:167-169`, `public_key` and `secret` `:211-225`, `fetch_key` and
`base64_decoded_jwt_secret` `:237-245`, `user_info` and `access_token` `:263-289`, `decode_id_token` to
`decode_with_each_key!` `:299-366`, `configured_public_key` to `parse_jwk_key` `:407-424`,
`id_token_callback_phase` to `verify_id_token!` `:453-488`, and `CallbackError` `:490-503`.

Tests: the rest of `openid_connect_test.rb`, and `test/fixtures/test.crt`.

`omniauth-provider-shared-setup` (RFC 0451) gives the local HTTP provider for the sign-in tests. It needs a
discovery document and a key set on top; add them here.

The strategy rescues only `CallbackError`, `Rack::OAuth2::Client::Error`, timeouts and socket errors. Any other
error, such as a bad signature, reaches OmniAuth's own handler
(`packages/omniauth/lib/strategy.ts:455-459`), which fails with the message as the key.

## Acceptance criteria

- [ ] The remaining tests are ported and matched, all 59 in total, and `parity:api` reports 100%.
- [ ] A user signs in through the mounted middleware against the local provider with `code`, with `code` and PKCE,
      and with `id_token`.
- [ ] **A rejected callback sets no `omniauth.auth` and never calls the app.** This is asserted for every
      rejected case below, in both flows where it applies.
- [ ] **State.** A wrong, missing or reused state fails with `csrf-detected`. `requireState: false` still rejects a
      wrong one.
- [ ] **Nonce.** A wrong, missing or reused nonce is rejected. A `nonce` parameter cannot replace the session's. A test
      records that it is used when the session has none, as the gem's own test requires.
- [ ] **PKCE.** The stored verifier is sent once and removed. The provider rejects a wrong one, and the failure
      carries its error code.
- [ ] **ID token.** A bad signature, a wrong issuer, a wrong audience, an expired token, `none` and `None` are each
      rejected. `clientOptions.audience` replaces the client id in the audience check.
- [ ] **Algorithm.** `clientSigningAlg` rejects any other with `invalid-jwt-algorithm`. An HMAC token is only ever
      checked against the client secret or `jwtSecretBase64`, never against a public key.
- [ ] **Keys.** They come from discovery, `clientJwkSigningKey` (a key or a set), `clientX509SigningKey` or `jwksUri`,
      in the gem's order. No key fails with `invalid-jwt-key`. With no `kid`, each key is tried; with an unknown
      one, `KidNotFound`. After the provider changes its key, the next callback succeeds without a restart.
- [ ] **User info.** If open question 1 is settled as (a), a sign-in where the provider's user info has another
      `sub` than the ID token fails. The check itself is in `omniauth-openid-connect-client-adapter`. With no ID
      token, the sign-in succeeds.
- [ ] `code` and `id_token` are the only response types that succeed. A missing parameter fails with `missing-code`
      or `missing-id-token`. In the `code` flow, no ID token in the token response is accepted.
- [ ] A timeout fails with `timeout`, and an unreachable provider with `failed-to-connect`.
- [ ] `verifyIdToken` is awaited before the auth hash is built, and `pnpm parity:promises` passes.
- [ ] The package README shows one setup with discovery and one without, and recommends setting
      `clientSigningAlg`.
