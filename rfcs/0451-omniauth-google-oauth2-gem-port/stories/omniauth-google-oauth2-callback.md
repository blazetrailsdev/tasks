---
title: "Port Google's callback routes, access token check, hosted domain check and extra"
status: in-progress
updated: 2026-12-27
rfc: "0451-omniauth-google-oauth2-gem-port"
cluster: google-strategy
packages: ["omniauth-google-oauth2"]
deps:
  - omniauth-google-oauth2-strategy
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11938
claim: "2026-12-27T04:34:21Z"
assignee: "omniauth-google-oauth2-callback"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2. From `lib/omniauth/strategies/google_oauth2.rb` at `v1.2.3`: `extra`
(`:137-144`), `custom_build_access_token` and its `build_access_token` alias
(`:150-162`), `sanitize_for_log`, `trusted_client_ids`, `id_token_claims` and its cache
(`:174-216`), `get_access_token` (`:222-254`), `client_get_token` and its options
(`:363-369`, `:382-384`), `verify_token` (`:459-464`) and `verify_hd` (`:466-477`). The
examples are in `google_oauth2_spec.rb:430-619`, `:804-1013` and `:1419-1573`.

For a JSON body the gem reads `rack.input` and puts a fresh stream back (`:234-237`). In
trails that read gives a `Uint8Array`, so the parse has to decode UTF-8 first.

`direct_token_hash` (`:260-265`) belongs to the next story. Until it lands, the port
drops a caller's ID token, which is what the gem does with one it cannot verify.

## Acceptance criteria

- [ ] **Audience of an access token.** An access token from the request is used only when
      `tokeninfo` gives an `aud` that is `clientId` or in `authorizedClientIds`. Any other
      token fails with `invalid-credentials`.
- [ ] A refresh token or expiry supplied with it never reaches the auth hash.
- [ ] **Issuer, audience, expiry and not-before** of an ID token from the token endpoint
      are checked with `jwtLeeway`. A token missing `iss`, `aud`, `exp` or `sub` is
      rejected.
- [ ] `skipJwt` leaves `extra.idInfo` out.
- [ ] **Hosted domain.** `hd` works as a string, an array, a function and `*`. For a
      string, an array or a function, a user whose domain does not match, or who has
      none, fails the sign-in. For `*`, every user passes, one with no domain included,
      as in the gem's `verify_hd` (`:466-477`).
- [ ] A callback with no usable credential, a JSON body that is not an object, or a body
      that does not parse fails with `invalid-credentials`. The logged parse error is one
      line of bounded length.
- [ ] After a JSON callback, a later middleware can still read the body.
- [ ] The spec examples in the ranges above are ported and pass.
- [ ] A sign-in passes against the shared local HTTP provider with PKCE on.
