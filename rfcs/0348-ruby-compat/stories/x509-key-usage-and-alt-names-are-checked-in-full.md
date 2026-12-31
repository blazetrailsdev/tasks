---
title: "X509: keyUsage and subjectAltName are checked in full, as OpenSSL checks them"
status: draft
updated: 2026-12-31
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found reviewing trails#12118, against ruby 3.3.11 on OpenSSL 3.6.2. That PR made a certificate with a malformed extension give `false` and error 20 from `Store#verify` (`vendor/ruby/v3.3.11/ext/openssl/ossl_x509store.c:488-503`), as OpenSSL does. `x509-certificate-refuses-der-openssl-refuses` says `keyUsage` and `subjectAltName` are done, but two gaps remain in `packages/ruby-compat/lib/openssl.ts`:

- `_keyUsage` accepts a value whose only set bits are after the second byte, such as `03 04 00 00 00 01`. Ruby answers `false` and 20. The results fit OpenSSL testing the first two bytes only. `Extension#value` (`vendor/ruby/v3.3.11/ext/openssl/ossl_x509ext.c:394-408`) also returns `""` when no named bit is set, where Ruby prints the raw bytes. `03 04 00 00 01 73` shows that alone: both sides verify it.
- `_isWellFormed` checks only that a `subjectAltName` splits into elements. Entries that are not valid general names pass, such as `30 02 05 00`, `30 03 06 01 61`, `30 03 80 01 61` and `30 03 A4 01 30`, on a leaf, an intermediate or a root. Ruby answers `false` and 20. `value` raises `NotImplementedError` for them, where Ruby prints the raw bytes. It also raises for valid `DirName` and `Registered ID` entries, which Ruby prints.

## Acceptance criteria

- [ ] `keyUsage` is malformed when its first two bytes have no bit set, and `value` prints the raw bytes when no named bit is set.
- [ ] A `subjectAltName` with an entry Ruby refuses makes `Store#verify` answer `false` and 20, and `value` print the raw bytes.
- [ ] `value` prints `DirName` and `Registered ID` entries as Ruby does.
- [ ] Tests use the values above with verdicts taken from Ruby, and fail on the current code.
