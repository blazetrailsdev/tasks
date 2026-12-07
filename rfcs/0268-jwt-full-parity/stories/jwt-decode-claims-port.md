---
title: "jwt: port Decode and JWT.decode; finish jwt_spec, error_spec, signing_algorithm_spec"
status: in-progress
updated: 2026-12-07
rfc: "0268-jwt-full-parity"
cluster: jwt-claims-decode
packages: ["jwt"]
deps: ["jwt-encoded-token-port", "jwt-jwk-rsa-set-port"]
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11242
claim: "2026-12-07T19:15:02Z"
assignee: "jwt-decode-claims-port"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design, "Decode last, apart from X5C". This story was split out of
`jwt-full-port` and rescoped when it moved from RFC 0262: claims and
`EncodedToken` now belong to `jwt-claims-verifiers-port` and
`jwt-encoded-token-port`. Still unported: `decode.rb` (14 methods),
`JWT.decode` (`jwt.rb:41-43`), and the one missing method in
`jwa/signing_algorithm.rb`. `Decode` builds verifiers through
`JWA.create_verifiers` (`jwt-jwk-port`) and resolves keys through
`JWK::KeyFinder` (`jwt-jwk-rsa-set-port`).

## Acceptance criteria

- `decode.rb` is ported, `JWT.decode` is exported, and `signing_algorithm.rb`
  is at 100%.
- These specs are ported and pass: `spec/jwt/jwt_spec.rb` (82),
  `error_spec.rb` (29), `jwk/decode_with_jwk_spec.rb` (18),
  `jwa/signing_algorithm_spec.rb` (11), `concurrent_encode_decode_spec.rb` (1),
  and the missing `jwa/ecdsa_spec.rb` example "raises a JWT::EncodeError".
  The total is 142.
- `error_spec.rb` does not need X5C: all error classes are in `error.rb`.
- Clear any `it.skip` left by `jwt-encoded-token-port` for JWK.
- Optional: `spec/integration/readme_examples_spec.rb` (RFC non-goal; it does
  not count toward parity).

## If it overruns

Most of the 700 LOC is translated spec code. `decode.rb` itself is 14
methods. If the PR goes past 700, keep `decode.rb`, `JWT.decode` and
`jwt_spec.rb` (82) here. Move `error_spec.rb`, `decode_with_jwk_spec.rb`,
`signing_algorithm_spec.rb`, `concurrent_encode_decode_spec.rb` and the
ecdsa example to a new story, `jwt-decode-remaining-specs` (`tasks new`).
That story depends on this one, and `jwt-x5c-port` should depend on it too.
