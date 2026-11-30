---
title: "jwt: port the rest of ruby-jwt 3.3.1 (decode, JWK, HMAC/RSA/PS/none, X5C) to full parity"
status: blocked
updated: 2026-11-30
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: "2026-11-30T03:28:36Z"
assignee: "jwt-full-port"
blocked-by: "packages/jwt and vendor/ruby-jwt are not on main: they land with trails#10888 (open, unmerged); resume once it merges"
closed-reason: null
---

## Context

`@blazetrails/jwt` was extracted from trails#10888 with only the path
web-push needs: `JWT.encode` signing ES256 (`packages/jwt/lib/encode.ts`,
`token.ts`, `jwa/ecdsa.ts`). Against `vendor/ruby-jwt/v3.3.1/lib/jwt/`,
`pnpm parity:api --package jwt` reads 63/321 methods (19.6%) and
`pnpm parity:test --package jwt` reads 10/522 examples (only
`spec/jwt/jwa/ecdsa_spec.rb` is credited).

Unported, by file (methods missing):

- `decode.rb` (14), `encoded_token.rb` (27), `encoded_token/claims_context.rb` (4)
- `claims/*.rb`: audience, crit, decode_verifier, expiration, issued_at,
  issuer, jwt_id, not_before, required, subject (3-4 each); `claims.rb` (3),
  `claims/verifier.rb` (1)
- `configuration.rb`, `configuration/{container,decode_configuration,jwk_configuration}.rb` (39)
- `jwa.rb` (5), `jwa/{hmac,none,ps,rsa,verifier_context}.rb` (21),
  `jwa/signing_algorithm.rb` (1), `jwa/unsupported.rb` (2)
- `jwk.rb` and `jwk/{ec,hmac,key_base,key_finder,kid_as_key_digest,rsa,set,thumbprint}.rb` (98)
- `x5c_key_finder.rb` (4), `jwt.rb` (3), `token.rb` (2), `version.rb` (3)

ruby-compat prerequisites likely needed: `OpenSSL::PKey::RSA` JWK
import/export (n/e/d/p/q params), RSA-PSS sign/verify, `OpenSSL::X509`
chain verification for `X5cKeyFinder`, and `OpenSSL.fixed_length_secure_compare`
for HMAC. `OpenSSL::PKey::EC` already landed with the extraction.

## Acceptance criteria

- `pnpm parity:api --package jwt` reads 321/321 (or every remaining row is a
  ratified `PERMANENT` skip).
- `pnpm parity:test --package jwt` reads 522/522 against
  `vendor/ruby-jwt/v3.3.1/spec/jwt/`, test files laid out as `<name>-spec.test.ts`.
- Split into further stories per area (decode/claims, JWK, JWA algorithms, X5C)
  if one PR cannot hold it.
