---
title: "Create @blazetrails/omniauth-auth0: client assertion, telemetry and ID token signature checks"
status: in-progress
updated: 2026-12-27
rfc: "0446-omniauth-auth0-gem-port"
cluster: auth0-strategy
packages: ["omniauth-auth0"]
deps:
  - omniauth-provider-shared-setup
  - ruby-compat-net-http-class-get
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11938
claim: "2026-12-27T04:15:17Z"
assignee: "omniauth-auth0-package-setup"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2 and 5. From `omniauth-auth0` at `v3.2.0`: `lib/omniauth/auth0/errors.rb`
(10 lines), `jwt_token.rb` (38), `telemetry.rb` (36), `lib/omniauth-auth0/version.rb`, and
the specs `jwt_token_spec.rb` (87) and `telemetry_spec.rb` (28). Open question 1 settles
what `telemetry` reports.

From `lib/omniauth/auth0/jwt_validator.rb`, this story also ports everything but the claim
checks: the constructor, `verify_signature`, `decode`, `token_head`, the key lookup and the
helpers (`:20-58`, `:76-172`), with `jwt_validator_spec.rb:1-158` and its helpers
(`:742-807`).

- `extract_key` (`:123-131`) picks the key from the token's `alg`, and `decode_opts`
  (`:110-121`) then allows only that algorithm.
- `jwks_public_cert` (`:88-93`) reads the key from the `x5c` certificate. trails has
  `OpenSSL.X509.Certificate#publicKey` (`packages/ruby-compat/lib/openssl.ts:2896`).
- The key set is kept per validator. The strategy builds one validator per sign-in.
- The spec signs with the 13-byte secret `CLIENT_SECRET`. trails' `Hmac` allows a short
  key unless `enforceHmacKeyLength` is set (`packages/jwt/lib/jwa/hmac.ts:54-72`).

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
- [ ] **Signature.** `decode` and `verifySignature` refuse a token with a bad RS256 or HS256
      signature, an unknown `kid`, or an `alg` other than those two, `none` included.
- [ ] **Algorithm confusion.** A token whose header says HS256, signed with the RSA public
      key as the secret, is refused.
- [ ] An unreachable or malformed key set raises, and never yields claims.
- [ ] Both specs and the validator examples in the range above pass.
- [ ] `verify` is absent, not a stub that skips the claim checks, and is recorded against
      `omniauth-auth0-jwt-validator`. The strategy is recorded against its own story.
