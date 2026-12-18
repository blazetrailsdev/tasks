---
title: "jwt: un-skip the RSA-JWK token_spec tests and the encoded_token_spec skip"
status: draft
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: jwt-parity-true-up
packages:
  - "jwt"
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/jwt/test/token-spec.test.ts:41-50` has 4 `it.skip("signs the token")`
placeholders under "when RSA JWK is given as key", marked
`BLOCKED: jwt-jwk-rsa-set-port`. That port has landed: `jwk/set_spec.rb` and
`jwk/rsa_spec.rb` are both ✓. `test/encoded-token-spec.test.ts:322` has one
more `it.skip("raises an error")`.

## Acceptance criteria

- [ ] Port the 4 `token_spec.rb` RSA-JWK cases from
      `vendor/ruby-jwt/v3.3.1/spec/jwt/token_spec.rb`, and drop the BLOCKED
      comments.
- [ ] Port the `encoded_token_spec.rb` skip, or make it a permanent skip and
      say why in the test.
- [ ] `token_spec.rb` and `encoded_token_spec.rb` show ✓ in `parity:test`.
