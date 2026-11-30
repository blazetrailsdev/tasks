---
title: "jwt: port decode, EncodedToken and claims verifiers (decode.rb, encoded_token.rb, claims/*.rb)"
status: draft
updated: 2026-11-30
rfc: "0262-campfire-port"
cluster: null
packages: ["jwt"]
deps: ["jwt-jwk-port"]
deps-rfc: []
est-loc: 1000
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Split from `jwt-full-port`. Unported under `vendor/ruby-jwt/v3.3.1/lib/jwt/`:
`decode.rb` (14 methods), `encoded_token.rb` (27),
`encoded_token/claims_context.rb`, `claims.rb`, `claims/{audience,crit,
decode_verifier,expiration,issued_at,issuer,jwt_id,not_before,required,
subject}.rb`, the rest of `claims/verifier.rb`'s `VERIFIERS`, `token.rb`'s
remaining 2 methods, and `JWT.decode` (`jwt.rb:41-43`). `Decode` builds
verifiers through `JWA.create_verifiers` (jwt-jwk-port).

## Acceptance criteria

- Above files ported; `JWT.decode` exported.
- `spec/jwt/jwt_spec.rb`, `encoded_token_spec.rb`, `token_spec.rb`,
  `claims_spec.rb`, `claims/*_spec.rb`, `error_spec.rb`,
  `jwa/signing_algorithm_spec.rb`, `concurrent_encode_decode_spec.rb`,
  `spec/integration/readme_examples_spec.rb` ported. Split further if needed.
