---
title: "jwt: port JWK core (KeyBase, EC, HMAC, Thumbprint, KidAsKeyDigest), JwkConfiguration and JWA.create_verifiers"
status: in-progress
updated: 2026-12-06
rfc: "0268-jwt-full-parity"
cluster: jwt-jwk
packages: ["jwt", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11207
claim: "2026-12-06T21:24:19Z"
assignee: "jwt-jwk-port"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design, "JWK in two parts" (part one). This story was split out of
`jwt-full-port`; RSA, `Set` and `KeyFinder` now belong to
`jwt-jwk-rsa-set-port`. Not ported: `jwk.rb` (6), `jwk/key_base.rb` (8),
`jwk/hmac.rb` (13), `jwk/ec.rb` (21), `jwk/thumbprint.rb` (4),
`jwk/kid_as_key_digest.rb` (2), and `configuration/jwk_configuration.rb` (4).
`Container#jwk` / `reset!`'s `@jwk = JwkConfiguration.new`
(`configuration/container.rb:16`, `:25-32`) are missing from
`packages/jwt/lib/configuration/container.ts`. `JWA.create_verifiers`,
`validate_jwk_algorithms!` and `create_signer`'s `JWK::KeyBase` arm
(`jwa.rb:38-72`) are missing from `packages/jwt/lib/jwa.ts`. The dep on
`jwt-rsa-ps-port` was dropped because that story is done (trails#10965).
`JWK::EC#create_ec_key` builds DER with `OpenSSL::ASN1`
(`packages/ruby-compat/lib/openssl-asn1.ts`). If BN or ASN1 is missing
something, file it as a ruby-compat story and add it as a dep.

## Acceptance criteria

- The files above are ported; `JWK.import` / `create_from` dispatch to EC and
  HMAC. The RSA arm arrives in `jwt-jwk-rsa-set-port`.
- `Container` has `jwk` and its `reset!`; `JWA.create_signer` and
  `create_verifiers` have their JWK arms.
- `spec/jwt/jwk/ec_spec.rb` (27), `jwk/hmac_spec.rb` (22) and
  `configuration/jwk_configuration_spec.rb` (2) are ported and pass.
