---
title: "Verify a caller-supplied Google ID token against Google's published keys"
status: in-progress
updated: 2026-12-27
rfc: "0451-omniauth-google-oauth2-gem-port"
cluster: google-strategy
packages: ["omniauth-google-oauth2"]
deps:
  - omniauth-google-oauth2-callback
  - jwt-decode-awaits-an-async-jwks-loader
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11938
claim: "2026-12-27T04:34:27Z"
assignee: "omniauth-google-oauth2-caller-id-tokens"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2 and 5. From `lib/omniauth/strategies/google_oauth2.rb` at `v1.2.3`:
`cached_jwks` and `reset_jwks_cache!` (`:30-87`), `direct_token_hash` (`:260-265`),
`verified_id_token` (`:267-291`), `same_user?`, `at_hash_matches?` and `subjects_match?`
(`:297-333`), `userinfo_for` (`:338-340`), `google_jwks` (`:342-350`) and `parse_jwks`
(`:355-361`). The examples are in `google_oauth2_spec.rb:1014-1417`.

The gem fetches under its mutex on purpose, so concurrent sign-ins share one request.
The cache belongs to `GoogleOauth2` itself, and a subclass delegates to it.

## Acceptance criteria

- [ ] **Signature.** An ID token that is unsigned, signed by an unknown key, signed with
      HS256, or signed with Google's public key as an HMAC secret is discarded.
- [ ] **Audience, issuer, expiry, not-before.** A token that fails any of them, or lacks
      `iss`, `aud`, `exp` or `sub`, is discarded.
- [ ] **Subject.** A genuine token for a different user than the access token is
      discarded, with `skipInfo` on too. A matching `at_hash` is accepted without a
      user-info request; a stale or missing one falls back to comparing `sub`.
- [ ] **Failing closed.** When the keys or the user-info endpoint cannot be reached, or
      the key response is not an object with a `keys` array, the token is discarded and
      the sign-in goes on without it.
- [ ] A discarded token leaves neither `extra.idToken` nor `extra.idInfo`, and logs one
      line of bounded length however hostile its `kid` is.
- [ ] Concurrent callers share one key request. A forced refresh runs at most once per
      `JWKS_RETRY_INTERVAL`, a stale set is served while a refresh fails, and a failure
      with nothing cached backs off.
- [ ] `parity:api` and `parity:test` report 100% for the package.
