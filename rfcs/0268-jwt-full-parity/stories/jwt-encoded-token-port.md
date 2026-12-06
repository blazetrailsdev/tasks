---
title: "jwt: port EncodedToken, ClaimsContext and Token claim checks"
status: ready
updated: 2026-12-06
rfc: "0268-jwt-full-parity"
cluster: jwt-claims-decode
packages: ["jwt"]
deps: ["jwt-claims-verifiers-port"]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design. These are not ported: `encoded_token.rb` (27 methods),
`encoded_token/claims_context.rb` (4), and `Token#claim_errors` /
`#valid_claims?` in `token.rb` (2). All of them call `Claims::Verifier`
(`jwt-claims-verifiers-port`).

## Acceptance criteria

- `EncodedToken`, `EncodedToken::ClaimsContext` and the two `Token` methods
  are ported.
- `spec/jwt/encoded_token_spec.rb` (76) and `token_spec.rb` (19) are ported
  and pass. For a JWK-keyed example, use `it.skip` with a comment naming
  `jwt-jwk-rsa-set-port`. Do not drop it.
