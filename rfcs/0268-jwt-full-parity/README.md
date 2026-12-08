---
rfc: "0268-jwt-full-parity"
title: "jwt: full API and test parity with ruby-jwt 3.3.1"
status: closed
created: 2026-12-01
updated: 2026-12-08
owner: "@deanmarano"
packages:
  - "jwt"
  - "ruby-compat"
clusters:
  - jwt-claims-decode
  - jwt-jwk
priority: 3
---

# RFC 0268 — jwt: full API and test parity with ruby-jwt 3.3.1

## Summary

Bring `@blazetrails/jwt` to 100% `parity:api` and 100% `parity:test` against
`vendor/ruby-jwt/v3.3.1`. RFC 0262 ported only what web-push needs
(`JWT.encode` with ES256). Later 0262 stories added the HMAC, RSA, PS, none
and unsupported algorithms. Still missing: claims verification, `EncodedToken`,
`JWT.decode`, JWK and `X5cKeyFinder`. This RFC takes over the three open
jwt stories from 0262, adds three more, and sets the order.

## Motivation

Measured 2026-12-01 on a clean `pnpm build` of trails `origin/main`
(`6f08e971ab`):

- `pnpm parity:api --package jwt --missing --arity --inheritance`:
  **148/341 methods (43.4%)**, files 22/46, inheritance 15/15, arity 69/69.
- `pnpm parity:test -- --package jwt`: **59/522 tests (11.3%)**, 9/34 files.

Each remaining gap is a whole unported file, apart from a few methods left in
files that are already partly ported:

| Area                                                                                                                                                     | Methods missing | Spec examples missing |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------: | --------------------: |
| `claims.rb`, `claims/*.rb`                                                                                                                               |              35 |                    81 |
| `encoded_token.rb`, `claims_context.rb`, `token.rb`                                                                                                      |              33 |                    95 |
| JWK core (`jwk.rb`, `key_base.rb`, `jwk/hmac.rb`, `jwk/ec.rb`, `thumbprint.rb`, `kid_as_key_digest.rb`, `JwkConfiguration`, `Container`, `JWA.create_*`) |              62 |                    51 |
| JWK RSA, `Set`, `KeyFinder`                                                                                                                              |              44 |                    80 |
| `decode.rb`, `JWT.decode`, `SigningAlgorithm`                                                                                                            |              15 |                   142 |
| `x5c_key_finder.rb`                                                                                                                                      |               4 |                    14 |
| **Total**                                                                                                                                                |         **193** |               **463** |

The 142 decode examples come from `jwt_spec.rb` (82), `error_spec.rb` (29),
`jwk/decode_with_jwk_spec.rb` (18), `jwa/signing_algorithm_spec.rb` (11),
`concurrent_encode_decode_spec.rb` (1) and the one missing
`jwa/ecdsa_spec.rb` example ("raises a JWT::EncodeError"). `error_spec.rb`
finds every error class that `JWT` defines. All 48 of them live in
`lib/jwt/error.rb`, and `x5c_key_finder.rb` adds none. Its examples cover the
error hierarchy and `rescue JWT::DecodeError` behavior, which decode exercises.
They therefore pass once decode lands, and do not wait for X5C.

Without `JWT.decode` the package cannot verify a token. Any app that
authenticates with JWTs (bearer APIs, OIDC id-tokens through JWKS) has no path.

## Design

Each story ports Ruby files one-to-one, using the parity tool's names
(`claims/issued_at.rb` → `claims/issued-at.ts`). Each spec becomes
`<name>-spec.test.ts` next to the convention path. No new architecture is
needed. Specific points:

- **Claims before tokens.** `EncodedToken#verify_claims!` and
  `Token#claim_errors` / `#valid_claims?` call `Claims::Verifier`, so the
  `claims/*` verifiers land first. `claims.rb`'s three methods are currently
  credited to `error.ts` (`↦ error.ts` in the parity output). The claims story
  moves them to `claims.ts`.
- **JWK in two parts.** Part one is the base and the EC/HMAC key types:
  `KeyBase`, `JWK.import`/`create_from`, `Thumbprint`, `KidAsKeyDigest`,
  `JwkConfiguration`, `Container#jwk` plus `reset!`, and the JWK arms of
  `JWA.create_signer` / `create_verifiers` (`jwa.rb:38-72`). Part two is
  `JWK::RSA`, `JWK::Set` and `KeyFinder`. `jwk_spec.rb` builds RSA keys, so it
  goes in part two.
- **ruby-compat.** The RSA PEM/DER read, sign/verify and PSS support from
  `jwt-rsa-ps-port` (trails#10965) are on main, and `OpenSSL::ASN1` exists
  (`packages/ruby-compat/lib/openssl-asn1.ts`). `JWK::EC#create_ec_key` and
  `JWK::RSA#create_rsa_key_using_der` build DER with `ASN1::Sequence`. If a
  story finds a missing `OpenSSL::BN` or ASN1 feature, it files that as its own
  ruby-compat story and adds it as a `deps` entry. It does not stub the gap.
  `X5cKeyFinder` needs `X509::Store#verify`, `StoreContext`, CRLs and
  `Certificate.new(der)`, which ruby-compat does not have yet. That work is
  its own story, `ruby-compat-x509-store-verify`, so `jwt-x5c-port` stays
  small.
- **Decode last, apart from X5C.** `Decode` uses `EncodedToken`,
  `JWA.create_verifiers` and `JWK::KeyFinder`, so it waits for both
  branches.

## Non-goals

- **`spec/integration/readme_examples_spec.rb`:** `parity:test` only counts
  `spec/jwt/`. The decode story may port it, but it does not count toward the
  target.
- **New algorithms beyond 3.3.1** (EdDSA through `jwt-eddsa`, etc.): ruby-jwt
  ships them as separate gems.
- **Performance work:** this RFC is about parity, not speed.

## Alternatives considered

- **Keep the stories under RFC 0262:** 0262 is about porting campfire's
  dependencies, and its non-goals say "All of `jwt` … wait for a caller."
  Full parity is a separate goal with its own target, so it gets its own RFC.
- **One story per Ruby file:** this would make about 30 stories of 3–4
  methods each, and most specs cross several files. Grouping by what the specs
  need keeps each story's tests able to pass on their own.

## Rollout

1. `jwt-claims-verifiers-port`, `jwt-jwk-port` and `ruby-compat-x509-store-verify` (in parallel; no deps)
2. `jwt-encoded-token-port` (after claims) and `jwt-jwk-rsa-set-port` (after jwk)
3. `jwt-decode-claims-port` (after encoded-token and jwk-rsa-set)
4. `jwt-x5c-port` (after decode and x509)

## Stories

| Story                           | Deps                                                      | est-loc |
| ------------------------------- | --------------------------------------------------------- | ------: |
| `jwt-claims-verifiers-port`     | —                                                         |     550 |
| `jwt-encoded-token-port`        | `jwt-claims-verifiers-port`                               |     650 |
| `jwt-jwk-port`                  | —                                                         |     650 |
| `jwt-jwk-rsa-set-port`          | `jwt-jwk-port`                                            |     650 |
| `jwt-decode-claims-port`        | `jwt-encoded-token-port`, `jwt-jwk-rsa-set-port`          |     700 |
| `ruby-compat-x509-store-verify` | —                                                         |     400 |
| `jwt-x5c-port`                  | `jwt-decode-claims-port`, `ruby-compat-x509-store-verify` |     250 |

## Verification

- `pnpm parity:api --package jwt` reads **341/341**, or every remaining row is
  a ratified `PERMANENT` skip.
- `pnpm parity:test -- --package jwt` reads **522/522** with 0 misplaced.
- Per-story targets: the method and example counts in the Motivation table.
  Each story's PR states the before and after numbers.

## Open questions

None. The X509 question (whether `X5cKeyFinder` needs a separate ruby-compat
story) is settled: the gaps are already known, so
`ruby-compat-x509-store-verify` is declared up front.

## Changelog

- 2026-12-01: initial RFC. Took over `jwt-decode-claims-port`, `jwt-jwk-port`
  and `jwt-x5c-port` from RFC 0262 and rescoped them. Added
  `jwt-claims-verifiers-port`, `jwt-encoded-token-port` and
  `jwt-jwk-rsa-set-port`.
- 2026-12-01: review fixes. Fixed the Motivation table. Explained why
  `error_spec` does not need X5C. Added a split fallback for decode. Split
  X509 out up front as `ruby-compat-x509-store-verify`.
