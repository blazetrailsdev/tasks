---
title: "ruby-compat: add OpenSSL::OpenSSLError base and seat EC::Point::Error at its Ruby path"
status: draft
updated: 2026-12-06
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

MRI defines `OpenSSL::OpenSSLError` (`vendor/ruby/v3.3.11/ext/openssl/ossl.c`, `eOSSLError`) as the base of every OpenSSL error. `OpenSSL::PKey::EC::Point::Error` is `rb_define_class_under(cEC_POINT, "Error", eOSSLError)` (`vendor/ruby/v3.3.11/ext/openssl/ossl_pkey_ec.c:1602`). `PKeyError` and `ASN1Error` sit under it too.

ruby-compat has no `OpenSSLError`. `PointError` (`packages/ruby-compat/lib/openssl-pkey-ec.ts`), `PKeyError` and `ASN1Error` all extend `StandardError`. So a ported `rescue OpenSSL::OpenSSLError` misses them.

`PointError` is also not reachable as `OpenSSL::PKey::EC::Point::Error`. A `static Error` on `Point` counted as extra surface in a no-counterpart file and failed the extra-surface gate (trails#11207). So jwt's `JWK::EC#create_point` (`vendor/ruby-jwt/v3.3.1/lib/jwt/jwk/ec.rb:157-178`) imports `PointError` from `@blazetrails/ruby-compat/openssl-pkey-ec`.

## Acceptance criteria

- ruby-compat defines `OpenSSLError extends StandardError`, exposed as `OpenSSL.OpenSSLError`.
- `PKeyError`, `ASN1Error`, `BNError` and `PointError` extend it, as MRI's classes do.
- `Point::Error` is reachable at its Ruby path without growing ruby-compat's extra-surface marks.
- `packages/jwt/lib/jwk/ec.ts` and its spec read it at that path, not by importing from `openssl-pkey-ec`.
