---
title: "X509::ExtensionFactory encodes every option or raises, as OpenSSL does"
status: draft
updated: 2026-12-27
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

`OpenSSL::X509::ExtensionFactory#createExtension` (`packages/ruby-compat/lib/openssl.ts:2843`)
encodes a few extension strings by hand. Ruby passes the string to OpenSSL
(`vendor/ruby/v3.3.11/ext/openssl/ossl_x509ext.c:219-329`), which encodes every option or
raises `ExtensionError`. The port drops some options without an error. Found on trails#11938,
which extended the method for PKCS #12. Compared with ruby 3.3.11 on OpenSSL 3.6.2:

| Call                                              | Ruby (DER, or error)                         | trails                                                                         |
| ------------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------ |
| `basicConstraints`, `CA:TRUE,pathlen:0`           | `300f0603551d13040830060101ff020100`         | `300c0603551d13040530030101ff`: **no path length, so the CA is unconstrained** |
| `basicConstraints`, `bogus`                       | `ExtensionError`                             | an empty sequence                                                              |
| `keyUsage`, `digitalSignature,bogus`              | `ExtensionError`                             | `digitalSignature` alone                                                       |
| `keyUsage`, `decipherOnly`                        | `300c0603551d0f04050303070080`               | an empty bit string                                                            |
| `subjectKeyIdentifier`, `0102`                    | `300b0603551d0e040404020102`                 | `NotImplementedError`                                                          |
| `subjectAltName`, `URI:http://x` or `email:a@b.c` | encoded                                      | `ArgumentError`                                                                |
| `subjectAltName`, `bogus:x`                       | `ExtensionError`                             | `ArgumentError`                                                                |
| `extendedKeyUsage`, `serverAuth`                  | `30130603551d25040c300a06082b06010505070301` | `NotImplementedError`                                                          |
| `authorityKeyIdentifier`, `keyid,issuer:always`   | issuer name and serial encoded               | `NotImplementedError`                                                          |

## Acceptance criteria

- [ ] Every row above gives Ruby's DER, or Ruby's error class and message
      (`<oid> = [critical,]<value>: error in extension (name=<oid>, value=<value>)`).
- [ ] No option the port does not encode is dropped silently.
- [ ] `authorityKeyIdentifier` takes `keyid`, `issuer` and their `:always` forms together,
      with the results `ruby -ropenssl` gives for an issuer with and without a key identifier.
- [ ] Tests compare DER bytes with values taken from Ruby, and fail on the current code.
