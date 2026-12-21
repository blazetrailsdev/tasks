---
title: "ruby-compat: RSA and EC constructors read PEM bytes"
status: draft
updated: 2026-12-21
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

MRI reads PEM or DER from one String in every key constructor: `OpenSSL::PKey::RSA.new` (`vendor/ruby/v3.3.11/ext/openssl/ossl_pkey_rsa.c:100-113`), `EC.new` (`vendor/ruby/v3.3.11/ext/openssl/ossl_pkey_ec.c:164-166`) and `PKey.read` (`vendor/ruby/v3.3.11/ext/openssl/ossl_pkey.c:237-238`) all call `ossl_pkey_read_generic`. trails#11687 made only `pkeyRead` in `packages/ruby-compat/lib/openssl.ts` accept PEM as a `Uint8Array`. The `RSA` constructor there and the `EC` constructor in `openssl-pkey-ec.ts` still treat bytes as DER, so `new OpenSSL.PKey.RSA(await File.binreadAsync(path))` fails on a PEM file.

The same PR added `rootCertificates` to the HTTP adapter (`packages/ruby-compat/lib/http-adapter.ts`), reading `tls.getCACertificates("default")`. Only the `REDIS_URL`-gated redis tests reach either change.

## Acceptance criteria

- [ ] `RSA` and `EC` constructors accept PEM bytes, and the decode in `pkeyRead` is gone.
- [ ] ruby-compat tests cover PEM bytes for `RSA`, `EC` and `PKey.read`, and the adapter's `rootCertificates` including the host's extra CAs.
