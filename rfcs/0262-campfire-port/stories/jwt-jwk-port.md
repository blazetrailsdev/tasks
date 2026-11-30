---
title: "jwt: port JWK (jwk.rb, jwk/*.rb), JwkConfiguration and JWA.create_verifiers"
status: draft
updated: 2026-11-30
rfc: "0262-campfire-port"
cluster: null
packages: ["jwt"]
deps: ["jwt-rsa-ps-port"]
deps-rfc: []
est-loc: 900
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Split from `jwt-full-port`. `vendor/ruby-jwt/v3.3.1/lib/jwt/jwk.rb` and
`jwk/{ec,hmac,key_base,key_finder,kid_as_key_digest,rsa,set,thumbprint}.rb`
are unported (98 methods). `configuration/jwk_configuration.rb` names
`JWK::KidAsKeyDigest` / `JWK::Thumbprint`, so `Container#reset!`'s
`@jwk = JwkConfiguration.new` (`configuration/container.rb:25-31`) is
not yet ported in `packages/jwt/lib/configuration/container.ts`. `JWA.create_verifiers` and
`validate_jwk_algorithms!` (`jwa.rb:49-72`) and `create_signer`'s JWK arm
(`jwa.rb:38-46`) wait on `JWK::KeyBase`; `createSigner` in `packages/jwt/lib/jwa.ts`
lacks that arm.

## Acceptance criteria

- `jwk/*.rb`, `jwk_configuration.rb`, `create_verifiers`,
  `validate_jwk_algorithms!` ported.
- `Container`'s `jwk` accessor and `reset!`'s `@jwk = JwkConfiguration.new`
  (`configuration/container.rb:16`, `:32`) added in
  `packages/jwt/lib/configuration/container.ts`.
- `JWA.create_signer`'s `JWK::KeyBase` arm (`jwa.rb:38-46`) added in
  `packages/jwt/lib/jwa.ts`.
- `spec/jwt/jwk_spec.rb`, `spec/jwt/jwk/*_spec.rb`,
  `spec/jwt/configuration/jwk_configuration_spec.rb` ported as `<name>-spec.test.ts`.
