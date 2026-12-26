---
title: "Port OmniAuth::Auth0::JWTValidator"
status: draft
updated: 2026-12-26
rfc: "0000-omniauth-auth0-gem-port"
cluster: auth0-strategy
packages: ["omniauth-auth0"]
deps:
  - omniauth-auth0-package-setup
  - ruby-compat-net-http-class-get
deps-rfc: []
est-loc: 930
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2 and 4. `lib/omniauth/auth0/jwt_validator.rb` (294 lines at `v3.2.0`) and
its spec (807 lines, 702 of code).

- `extract_key` (`:123-131`) picks the key from the token's `alg`, and `decode_opts`
  (`:110-121`) then allows only that algorithm.
- `decode` and `verify_signature` turn off ruby-jwt's claim checks. `verify_claims`
  (`:174-189`) makes them, in a fixed order that decides which message a bad token gives.
- `jwks_public_cert` (`:88-93`) reads the key from the `x5c` certificate. trails has
  `OpenSSL.X509.Certificate#publicKey` (`packages/ruby-compat/lib/openssl.ts:2896`).
- The key set is kept per validator. The strategy builds one validator per sign-in.
- The spec signs with the 13-byte secret `CLIENT_SECRET`. trails' `Hmac` allows a short
  key unless `enforceHmacKeyLength` is set (`packages/jwt/lib/jwa/hmac.ts:54-72`).

## Acceptance criteria

- [ ] **Signature.** A token with a bad RS256 or HS256 signature, an unknown `kid`, or an
      `alg` other than those two, `none` included, is refused.
- [ ] **Algorithm confusion.** A token whose header says HS256, signed with the RSA public
      key as the secret, is refused.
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
