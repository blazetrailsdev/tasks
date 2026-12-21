---
title: "SSLContext reads caPath by subject hash"
status: draft
updated: 2026-12-21
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/openssl.ts` `SSLContext#_setup()` ignores `caPath`, and `setParams` then skips the default store. A `Net::HTTP` caller with only `ca_path` therefore gets the host's default roots, where Ruby trusts only the directory. `packages/redis/lib/client.ts` `Config#sslContext` raises `NotImplementedError` for it (trails#11687).

OpenSSL finds a CA in the directory by subject hash: the file must be named `<X509_NAME_hash>.<n>`. A certificate saved under another hash is not trusted (`OpenSSL::X509::Store#add_path(...).verify` answers false in MRI 3.3.11). `ca_path` is `vendor/ruby/v3.3.11/ext/openssl/ossl_ssl.c` `ossl_sslctx_setup`; `X509::Name#hash` is `vendor/ruby/v3.3.11/ext/openssl/ossl_x509name.c` `ossl_x509name_hash`. `Name` in ruby-compat has no `hash`.

## Acceptance criteria

- [ ] `OpenSSL::X509::Name#hash` is ported and answers `1dee2207` for `packages/redis/test/support/ssl/trusted-ca.crt`.
- [ ] `SSLContext#_setup()` reads from `caPath` only the certificates whose file name is their own subject hash; one saved under another hash is not trusted.
- [ ] An empty `caPath` trusts nobody, rather than the default roots.
- [ ] `Config#sslContext` in the redis package stops raising for `caPath`.
