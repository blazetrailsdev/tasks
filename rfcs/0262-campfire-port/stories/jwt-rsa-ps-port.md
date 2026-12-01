---
title: "jwt: port JWA RSA and PS (jwa/rsa.rb, jwa/ps.rb) with ruby-compat RSA sign/verify/PSS"
status: in-progress
updated: 2026-12-01
rfc: "0262-campfire-port"
cluster: null
packages: ["jwt", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: trails#10965
claim: "2026-12-01T15:53:59Z"
assignee: "jwt-rsa-ps-port"
blocked-by: null
closed-reason: null
---

## Context

Split from `jwt-full-port`. `vendor/ruby-jwt/v3.3.1/lib/jwt/jwa/rsa.rb` and
`jwa/ps.rb` call `OpenSSL::PKey::RSA#sign`, `#verify`, `#sign_pss`,
`#verify_pss`, and read PEM keys. ruby-compat's `RSA`
(`packages/ruby-compat/lib/openssl.ts`, `class RSA`) only generates a key pair
and dumps PEM: no `OpenSSL::PKey.read` arm for RSA, no sign/verify, no PSS
(`vendor/ruby/v3.3.11/ext/openssl/ossl_pkey_rsa.c`, `lib/openssl/pkey.rb`).

## Acceptance criteria

- ruby-compat `OpenSSL::PKey::RSA`: PEM/DER read, `sign`/`verify`,
  `sign_pss`/`verify_pss`, `public_key`, `n`/`e` readers.
- `JWT::JWA::Rsa` and `JWT::JWA::Ps` ported and registered.
- `spec/jwt/jwa/rsa_spec.rb`, `ps_spec.rb`, `spec/jwt/jwa_spec.rb`
  (`resolve_and_sort` with RS512) ported.
