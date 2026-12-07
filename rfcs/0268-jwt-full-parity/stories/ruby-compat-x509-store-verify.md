---
title: "ruby-compat: OpenSSL::X509 Store#verify, StoreContext, CRL and Certificate.new(der)"
status: in-progress
updated: 2026-12-07
rfc: "0268-jwt-full-parity"
cluster: jwt-claims-decode
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11222
claim: "2026-12-07T12:24:19Z"
assignee: "triage-carrier-only-ruby-compat-deviation-stories"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design. `vendor/ruby-jwt/v3.3.1/lib/jwt/x5c_key_finder.rb` calls
`OpenSSL::X509::Certificate.new(der)`, `#public_key`, `X509::Store` (`add_cert`,
`add_crl`, `flags`, `purpose`, `verify`), `StoreContext` (`chain`, `error`,
`error_string`) and `X509::CRL.new`. ruby-compat's `OpenSSL::X509`
(`packages/ruby-compat/lib/openssl.ts`) only builds and signs certificates.
The Ruby reference is `vendor/ruby/v3.3.11/ext/openssl/ossl_x509{store,cert,crl}.c`.

## Acceptance criteria

- The methods above are ported, following MRI semantics, enough for
  `spec/jwt/x5c_key_finder_spec.rb` to run: verifying a chain to a root,
  expired and revoked (CRL) errors, and an untrusted root.
- ruby-compat unit tests cover chain success, an expired leaf, a revoked
  leaf and a missing root.
