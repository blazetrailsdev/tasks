---
title: "jwt: port the non-numeric nbf decode tests and the RSA-JWK token_spec cases"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: jwt-parity-true-up
packages:
  - "jwt"
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11615
claim: "2026-12-20T10:50:50Z"
assignee: "jwt-port-nbf-and-rsa-jwk-token-tests"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package jwt --missing --cached` on trails `3d2c9df2a7`
shows 5 portable gaps:

- `claims/not_before_spec.rb` "when decoding a signed token with a
  non-numeric nbf" (spec lines 35–47): `rejects the token` and
  `accepts the token when nbf verification is disabled`. Neither has been ported.
- `packages/jwt/test/token-spec.test.ts:41-50` holds 3
  `it.skip("signs the token")` placeholders under "when RSA JWK is given as
  key", marked `BLOCKED: jwt-jwk-rsa-set-port`. That port has landed.

The other skips in `token_spec` and `encoded_token_spec` are already
`PERMANENT-SKIP` (the arity check) and are out of scope.

## Acceptance criteria

- [ ] Port both nbf cases into `test/claims/not-before-spec.test.ts`, with
      source fixes if they fail.
- [ ] Port the 3 RSA-JWK cases from
      `vendor/ruby-jwt/v3.3.1/spec/jwt/token_spec.rb`, and drop the BLOCKED
      comments.
- [ ] `claims/not_before_spec.rb` and `token_spec.rb` show 0 miss and no
      non-permanent skips.
