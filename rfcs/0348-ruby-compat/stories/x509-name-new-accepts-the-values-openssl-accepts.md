---
title: "X509::Name.new accepts and refuses the same DER and Array values as OpenSSL"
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

Left over from trails#12118. `OpenSSL::X509::Name.new` accepts and refuses slightly different input from MRI. Each case below was run against ruby 3.3.11 on OpenSSL 3.6.2.

From DER (`d2i_X509_NAME`, `vendor/ruby/v3.3.11/ext/openssl/ossl_x509name.c:169`), MRI accepts these and `packages/ruby-compat/lib/openssl.ts` (`_derToRdns`, `_derToNameEntries`, `_isNameValue`) raises `NameError`:

| Case                                      | DER                                  | MRI `to_s`                           |
| ----------------------------------------- | ------------------------------------ | ------------------------------------ |
| SEQUENCE value whose contents are not DER | `300e310c300a06035504033003020501`   | `/CN=0\x03\x02\x05\x01`              |
| constructed string value                  | `300f310d300b06035504032c040c026162` | `/CN=ab`                             |
| bytes after the name                      | `300c310a300806035504030c01610500`   | `/CN=a`, bytes dropped from `to_der` |
| RDN tagged `11`, not `31`                 | `300c110a300806035504030c0161`       | `/CN=a`, `to_der` keeps the `11`     |

From the Array form, `Name.new([["CN", value, type]])` (`ossl_x509name_add_entry`, `ossl_x509name.c:219-244`), values in hex:

| Value                            | Type      | MRI         | trails      |
| -------------------------------- | --------- | ----------- | ----------- |
| `3000`, `3003020501`, `30810105` | 17        | accepts     | `NameError` |
| `0c0161`                         | 16 and 17 | accepts     | `NameError` |
| `30820000`, `308100`             | 16        | `NameError` | accepts     |

## Acceptance criteria

- [ ] `Name.new` accepts, with MRI's `to_s` and `to_der`, every case above that MRI accepts.
- [ ] The Array form raises `NameError` for the two non-minimal lengths.
- [ ] Tests use the values above with results taken from Ruby, and fail on the current code.
