---
title: "X509::Certificate.new refuses the DER OpenSSL refuses"
status: draft
updated: 2026-12-31
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found reviewing trails#12118, against ruby 3.3.11 on OpenSSL 3.6.2. `ossl_x509_initialize` (`vendor/ruby/v3.3.11/ext/openssl/ossl_x509cert.c:110-137`) parses through `d2i_X509`, which checks the tag and length of every field. `Certificate`'s constructor (`packages/ruby-compat/lib/openssl.ts`) checks only some of them. The reviewer changed one byte at a time in a valid certificate. Of 3,520 variants Ruby refuses 1,034, and 285 of those load here. They include:

- a wrong tag on the version, serial, validity, either validity time, an extension or its OID
- trailing or missing bits in lengths, such as the empty SEQUENCE `30 81 00`, which Ruby refuses

trails#12118 made names, OIDs, lengths that run past the end, and five extensions (`basicConstraints`, `keyUsage`, `extendedKeyUsage`, `subjectKeyIdentifier`, `subjectAltName`) strict. These are left in `StoreContext#verify` (`vendor/ruby/v3.3.11/ext/openssl/ossl_x509store.c:709-719`), where OpenSSL marks the certificate invalid and gives error 20:

- a malformed `authorityKeyIdentifier`, `nameConstraints` or `crlDistributionPoints`, and a repeated extension
- `V_ERR_INVALID_CA` is 24 here and 79 in Ruby

BER that OpenSSL reads is refused here: an indefinite length (`30 80 00 00`) and a constructed OCTET STRING (`24 03 04 01 01`).

## Acceptance criteria

- [ ] `Certificate.new` raises `CertificateError` for every single-byte variant Ruby refuses, and loads those Ruby loads.
- [ ] A malformed or repeated extension of the kinds above gives `false` and error 20 from `Store#verify`.
- [ ] `V_ERR_INVALID_CA` is the value of the OpenSSL that Node reports.
- [ ] Tests use verdicts taken from Ruby, and fail on the current code.
