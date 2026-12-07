---
title: "jwt: port X5cKeyFinder (x5c_key_finder.rb) with ruby-compat X509 chain verification"
status: in-progress
updated: 2026-12-07
rfc: "0268-jwt-full-parity"
cluster: jwt-claims-decode
packages: ["jwt"]
deps: ["jwt-decode-claims-port", "ruby-compat-x509-store-verify"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11242
claim: "2026-12-07T19:15:02Z"
assignee: "jwt-decode-claims-port"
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
- The X509 primitives come from `ruby-compat-x509-store-verify`; this story
  only ports jwt code.
