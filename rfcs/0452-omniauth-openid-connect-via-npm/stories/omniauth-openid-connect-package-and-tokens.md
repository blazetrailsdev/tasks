---
title: "Create @blazetrails/omniauth-openid-connect, with ID token and key set handling over @blazetrails/jwt"
status: in-progress
updated: 2026-12-28
rfc: "0452-omniauth-openid-connect-via-npm"
cluster: oidc-adapter
packages: ["omniauth-openid-connect"]
deps: []
deps-rfc: []
est-loc: 850
priority: null
pr: trails#11974
claim: "2026-12-28T02:57:02Z"
assignee: "0452-omniauth-openid-connect"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 1, 3, 4 and 6.3. `packages/omniauth-openid` is the package to copy, and
`vendor/sources.ts:2173-2191` (`ruby-openid`) the entry to copy for a library that is vendored but
not ported.

| Source                    | Ref       | Commit                                     | `libPath`      | `testPath` |
| ------------------------- | --------- | ------------------------------------------ | -------------- | ---------- |
| `omniauth_openid_connect` | `v0.8.2`  | `c459542f643ae2cb999c126078ad90d02a09b1dd` | `lib/omniauth` | `test`     |
| `openid_connect`          | `v2.5.0`  | `3368bd4ed17dc819b24dca1a3718f302a0773c02` | `lib`          | `spec`     |
| `json-jwt`                | `v1.17.2` | `5fc6faed950f9dff9fd41ca663cf35ef12f46575` | `lib`          | `spec`     |
| `rack-oauth2`             | `v2.3.0`  | `de0c89d07dda8113d692386c6a99c44a66155fc8` | `lib`          | `spec`     |
| `swd`                     | `v2.0.3`  | `80cb364d6c710477bc6e08d09da616532a741495` | `lib`          | `spec`     |
| `webfinger`               | `v2.1.3`  | `01be2076b2199c37c2bd2a27457aef1a09d33f46` | `lib`          | `spec`     |

`swd` and `webfinger` are small, and `omniauth-openid-connect-client-adapter` reads both: `Config::Resource`
is a subclass of `SWD::Resource`, and issuer discovery goes through `WebFinger`.

The adapter classes in this story, and their Ruby originals:

- `JSON::JWT` and its errors: `json-jwt/lib/json/jws.rb` (`verify!`), `json/jwt.rb`.
- `JSON::JWK`, `JSON::JWK::Set`: `json/jwk.rb`, `json/jwk/set.rb`, and `with_jwk_support` in `json/jose.rb`.
- `ResponseObject::IdToken`, `::UserInfo`: `openid_connect/lib/openid_connect/response_object/`.

**The trap.** `packages/jwt/lib/jwa/signing-algorithm.ts:29-31` compares algorithm names without case, and
`packages/jwt/lib/jwa/none.ts:17-19` always verifies. A token with `"alg": "None"` verifies with no signature
unless the adapter refuses it.

## Acceptance criteria

- [ ] The six sources are in `vendor/sources.ts` and `vendor/sources.lock.json`. All but the first have
      `compareApi` and `compareTests` off, with a reason.
- [ ] `packages/omniauth-openid-connect` exists and `pnpm guards` passes. It pins `"oauth4webapi": "3.8.9"`
      exactly and depends on `@blazetrails/jwt`, not `jose`.
- [ ] `parity.config.ts` follows RFC § Design 4, with a `PERMANENT` `unportedFiles` row for every file of the
      five unported gems.
- [ ] `openid_connect/version.rb` and `openid_connect/errors.rb` are ported.
- [ ] **Algorithms.** Only `HS`, `RS`, `PS` and `ES` with 256, 384 and 512, and `ES256K`, are allowed, matched
      by case. One accepted token of each family has a test. `none`, `None`, `NONE`, a missing `alg` and an
      unknown one are rejected, with and without a signature.
- [ ] **Key confusion.** A token signed with HMAC, using the RSA public key's PEM or DER as the secret, is
      rejected against that key and against a set that holds it.
- [ ] An empty HMAC secret is rejected.
- [ ] An edited payload, an edited header and another key's signature are rejected with `VerificationFailed`.
- [ ] **Key sets.** A `kid` picks its key, and one not in the set raises `KidNotFound`. A key with no `kid` is
      found by its RFC 7638 thumbprint. A key of an unsupported type does not stop the others from working. A
      set that mixes RSA and EC keys works.
- [ ] A token with other than three parts, invalid base64 or invalid JSON raises `InvalidFormat`.
- [ ] `IdToken` requires `iss`, `sub`, `aud`, `exp` and `iat`. `verify` checks expiry, issuer, nonce and audience in
      that order, with the gem's error classes and messages. Each has an accepted and a rejected case: a token
      that expires this second is rejected, an issuer that differs by a trailing slash is rejected, and a nonce
      on only one side is rejected.
- [ ] Tests record what the gem does not check (RFC § Design 6.3): `azp`, `nbf` and a future `iat`.
