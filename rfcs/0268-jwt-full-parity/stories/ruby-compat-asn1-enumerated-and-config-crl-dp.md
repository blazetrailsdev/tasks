---
title: "ruby-compat-asn1-enumerated-and-config-crl-dp"
status: in-progress
updated: 2026-12-07
rfc: "0268-jwt-full-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11234
claim: "2026-12-07T16:24:23Z"
assignee: "ruby-compat-asn1-enumerated-and-config-crl-dp"
blocked-by: null
closed-reason: null
---

## Context

trails#11222 ported `X509::Store#verify`, `StoreContext`, `CRL`, `Revoked` and
`Certificate.new(der)` (`packages/ruby-compat/lib/openssl.ts`). The fixtures in
`vendor/ruby-jwt/v3.3.1/spec/jwt/x5c_key_finder_spec.rb` also need:

- `OpenSSL::ASN1::Enumerated` (`build_revoked`, spec :199), which
  `packages/ruby-compat/lib/openssl-asn1.ts` lacks (`vendor/ruby/v3.3.11/ext/openssl/ossl_asn1.c`).
- `OpenSSL::Config.parse` and `ExtensionFactory#config=`, plus
  `create_extension('crlDistributionPoints', '@crlDistPts')` (spec :20-23);
  `ExtensionFactory#createExtension` (`openssl.ts`) handles only
  `basicConstraints`, `keyUsage`, `subjectAltName`
  (`vendor/ruby/v3.3.11/ext/openssl/lib/openssl/config.rb`, `ossl_x509ext.c:219-329`).

## Acceptance criteria

- `OpenSSL.ASN1.Enumerated` encodes tag 10 and round-trips through `ASN1.decode`.
- `Config.parse` reads the spec's `[crlDistPts]` section; `createExtension("crlDistributionPoints", "@crlDistPts")` emits the CRL DP extension.
- ruby-compat tests cover both.
- This story owns the remainder of `ruby-compat-x509-store-verify`'s AC 1:
  with it, every fixture in `x5c_key_finder_spec.rb` builds, so the spec can
  run against trails' X509 port (trails#11222 shipped `Store#verify`,
  `StoreContext`, `CRL`, `Revoked` and `Certificate#sign(key, 'sha256')`).
