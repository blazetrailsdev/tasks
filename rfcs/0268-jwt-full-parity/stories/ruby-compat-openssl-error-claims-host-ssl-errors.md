---
title: "ruby-compat-openssl-error-claims-host-ssl-errors"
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
claim: "2026-12-07T16:53:41Z"
assignee: "ruby-compat-asn1-enumerated-and-config-crl-dp"
blocked-by: null
closed-reason: null
---

## Context

trails#11234 made every ruby-compat OpenSSL error class descend from `OpenSSLError` (`packages/ruby-compat/lib/openssl-error.ts`, `vendor/ruby/v3.3.11/ext/openssl/ossl.c:1129`). `SSLError` (`packages/ruby-compat/lib/openssl.ts`) has a `static [Symbol.hasInstance]` that also claims host TLS errors (`code` `ERR_SSL_*`, `ERR_TLS_*`, or a `SSL_VERIFY_CODES` entry). `OpenSSLError` has no such hook, so a host TLS error is `instanceof OpenSSL.SSL.SSLError` but not `instanceof OpenSSL.OpenSSLError`. Ruby has `SSLError < OpenSSLError` (`vendor/ruby/v3.3.11/ext/openssl/ossl_ssl.c:2616`), so `rescue OpenSSL::OpenSSLError` catches every SSL error.

A hook on `OpenSSLError` is inherited by every subclass (`CipherError`, `BNError`, …), and `openssl-error.ts` cannot import `SSLError` without a module-eval cycle (`openssl.ts` `extends OpenSSLError`).

## Acceptance criteria

- A host TLS error that `instanceof SSLError` claims is also `instanceof OpenSSLError`.
- `instanceof CipherError` (and the other subclasses) still does not claim host TLS errors.
- A ruby-compat test covers both.
