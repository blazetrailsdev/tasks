---
title: "jwt: port X5cKeyFinder (x5c_key_finder.rb) with ruby-compat X509 chain verification"
status: draft
updated: 2026-11-30
rfc: "0000-jwt-full-parity"
cluster: jwt-claims-decode
packages: ["jwt", "ruby-compat"]
deps: ["jwt-decode-claims-port"]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Split from `jwt-full-port`. `vendor/ruby-jwt/v3.3.1/lib/jwt/x5c_key_finder.rb`
(4 methods) needs `OpenSSL::X509::Store#verify`, `StoreContext`, CRL support
and `Certificate.new(der)` parsing with `public_key`; ruby-compat's
`OpenSSL::X509` (`packages/ruby-compat/lib/openssl.ts`) only builds and
signs certificates.

## Acceptance criteria

- `JWT::X5cKeyFinder` is ported; `spec/jwt/x5c_key_finder_spec.rb` (14) is ported and passes.
- If the ruby-compat X509 work alone goes past 400 LOC, file
  `ruby-compat-x509-store-verify` and depend on it (RFC open question 1).
