---
title: "X509::Name.new raises NameError for a field name OpenSSL refuses"
status: draft
updated: 2026-12-31
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found reviewing trails#12118, against ruby 3.3.11. `ossl_x509name_add_entry` (`vendor/ruby/v3.3.11/ext/openssl/ossl_x509name.c:239-242`) raises `NameError` from `X509_NAME_add_entry_by_txt` when OpenSSL cannot read the field name. The constructor calls it for each entry of an Array. Here:

- `new Name([["3.1", "a"]])` succeeds, and its DER reads back as `2.41`. `1.40` becomes `2.0`. Ruby raises `NameError`. `_encodeOid` (`packages/ruby-compat/lib/openssl-asn1.ts`) does not limit the first arc to 2, or the second to 39 when the first is 0 or 1.
- `ExtensionFactory#createExtension("extendedKeyUsage", "3.1")` has the same gap, through `_derOid`. Ruby raises `ExtensionError`.
- An unknown name such as `foo` raises `ArgumentError` from `Name#toDer`. Ruby raises `NameError` from the constructor.

## Acceptance criteria

- [ ] `_encodeOid` refuses a first arc above 2, and a second arc above 39 when the first is 0 or 1.
- [ ] The `Name` constructor raises `NameError` for those OIDs and for an unknown name, and `toDer` has no error left to raise for them.
- [ ] `extendedKeyUsage` raises `ExtensionError` for those OIDs, and `ASN1::ObjectId` raises what Ruby raises for them.
- [ ] Tests check each error class against Ruby, and fail on the current code.
