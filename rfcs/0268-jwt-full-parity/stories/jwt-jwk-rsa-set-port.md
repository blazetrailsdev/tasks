---
title: "jwt: port JWK::RSA, JWK::Set and JWK::KeyFinder"
status: in-progress
updated: 2026-12-07
rfc: "0268-jwt-full-parity"
cluster: jwt-jwk
packages: ["jwt", "ruby-compat"]
deps: ["jwt-jwk-port"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11228
claim: "2026-12-07T14:41:00Z"
assignee: "jwt-jwk-rsa-set-port"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design, "JWK in two parts" (part two). `jwk/rsa.rb` (23 methods),
`jwk/set.rb` (17) and `jwk/key_finder.rb` (4) are not ported.
`JWK::RSA#create_rsa_key_using_der` builds an RSA key from n/e/d/p/q through
`OpenSSL::ASN1::Sequence` and `OpenSSL::PKey::RSA.new(der)`. If a ruby-compat
gap shows up (for example, BN from binary or private-key DER import), file it
as its own story and add it as a dep.

## Acceptance criteria

- `JWK::RSA`, `JWK::Set`, `JWK::KeyFinder` are ported and registered in
  `JWK`'s class list.
- `spec/jwt/jwk/rsa_spec.rb` (38), `jwk/set_spec.rb` (29) and
  `spec/jwt/jwk_spec.rb` (13) are ported and pass.
