---
title: "ruby-compat: OpenSSL::PKCS12"
status: in-progress
updated: 2026-12-27
rfc: "0447-omniauth-entra-id-gem-port"
cluster: entra-groundwork
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 800
priority: null
pr: trails#11923
claim: "2026-12-27T04:23:07Z"
assignee: "ruby-compat-openssl-pkcs12"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 3. `omniauth-entra-id` reads a certificate with
`OpenSSL::PKCS12.new(File.read(path))`, then takes its `certificate` and `key`
(`lib/omniauth/strategies/entra_id.rb:227-237`). Its spec also calls
`OpenSSL::PKCS12.create`.

The Ruby class is `vendor/ruby/v3.3.11/ext/openssl/ossl_pkcs12.c` (275 lines): `create`,
`new`, `to_der`, `key`, `certificate`, `ca_certs`, `initialize_copy` and `PKCS12Error`.
Its tests are `vendor/ruby/v3.3.11/test/openssl/test_pkcs12.rb` (314 lines, 10 tests).

ruby-compat has the parts: `ASN1.decode` (`packages/ruby-compat/lib/openssl-asn1.ts`),
`X509.Certificate`, and `createDecipheriv`, `pbkdf2Sync` and `createHmac` on the crypto
adapter (`packages/ruby-compat/lib/crypto-adapter.ts:23-52`). What is new is the container
itself and the PKCS #12 key derivation (RFC 7292, appendix B), which the MAC uses.

OpenSSL 3 writes AES-256-CBC with PBKDF2 and a SHA-256 MAC. Files from older tools use
3DES and RC2-40. Node 26's OpenSSL offers 3DES but not RC2.

`OpenSSL::PKey::RSA.new` also takes a key in Ruby
(`vendor/ruby/v3.3.11/ext/openssl/ossl_pkey_rsa.c:99`). trails' constructor takes only a
number, string or bytes (`packages/ruby-compat/lib/openssl.ts:1701`), and the gem passes
it `certificate_file.key`.

## Acceptance criteria

- [ ] `OpenSSL.PKCS12` has every member listed above, and `test_pkcs12.rb` is ported.
- [ ] The MAC is checked before anything is decrypted. A wrong password or a changed file
      raises `PKCS12Error` with Ruby's message.
- [ ] No password and an empty password both open a file made with either.
- [ ] It reads files made by `openssl pkcs12 -export` with the default settings and with
      3DES, and `openssl pkcs12` reads what `create` writes.
- [ ] A cipher the runtime does not have, such as RC2-40, raises `PKCS12Error` and never
      gives back a partial result.
- [ ] `new OpenSSL.PKey.RSA(key)` accepts an `RSA`.
