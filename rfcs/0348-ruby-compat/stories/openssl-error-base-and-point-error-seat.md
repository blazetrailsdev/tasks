---
title: "ruby-compat: seat EC::Point::Error at its Ruby path"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat", "jwt"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: new surface"
---

## Context

MRI defines `OpenSSL::OpenSSLError` (`vendor/ruby/v3.3.11/ext/openssl/ossl.c`, `eOSSLError`) as the base of every OpenSSL error. `OpenSSL::PKey::EC::Point::Error` is `rb_define_class_under(cEC_POINT, "Error", eOSSLError)` (`vendor/ruby/v3.3.11/ext/openssl/ossl_pkey_ec.c:1602`). `PKeyError` and `ASN1Error` sit under it too.

trails#11234 added `OpenSSLError` (`packages/ruby-compat/lib/openssl-error.ts`) and made `PointError` (`packages/ruby-compat/lib/openssl-pkey-ec.ts`), `PKeyError`, `ASN1Error` and `BNError` extend it.

`PointError` is also not reachable as `OpenSSL::PKey::EC::Point::Error`. A `static Error` on `Point` counted as extra surface in a no-counterpart file and failed the extra-surface gate (trails#11207). So jwt's `JWK::EC#create_point` (`vendor/ruby-jwt/v3.3.1/lib/jwt/jwk/ec.rb:157-178`) imports `PointError` from `@blazetrails/ruby-compat/openssl-pkey-ec`.

## Acceptance criteria

- `Point::Error` is reachable at its Ruby path without growing ruby-compat's extra-surface marks.
- `packages/jwt/lib/jwk/ec.ts` and its spec read it at that path, not by importing from `openssl-pkey-ec`.
