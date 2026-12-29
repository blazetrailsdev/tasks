---
title: "omniauth-saml compares the certificate of a signature inside an EncryptedAssertion"
status: done
updated: 2026-12-29
rfc: "0453-omniauth-saml-via-npm"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 180
priority: null
pr: trails#12021
claim: "2026-12-29T16:02:25Z"
assignee: "omniauth-saml-compares-cert-inside-encrypted-assertion"
blocked-by: null
closed-reason: null
---

## Context

When the only signature is inside an `EncryptedAssertion`, the certificate embedded
in it is not compared with the configured one: only the key has to match
(`trustedCerts` in `packages/omniauth-saml/lib/ruby-saml/response.ts`, where
`signatureOf` finds no signature in the received document). So
`checkIdpCertExpiration` cannot tell apart an expired and a renewed certificate that
share a key, and `idpCertFingerprint` without `idpCert` raises.

ruby-saml reads the signature from the decrypted document (`doc_to_validate`) and
validates it with the embedded certificate, in both arms of `validate_signature`
(`vendor/ruby-saml/v1.18.1/lib/onelogin/ruby-saml/response.rb:872-953`).

node-saml decrypts internally, and the bytes it returns do not include the
signature, so the adapter has to decrypt the assertion itself to read the
certificate. RFC 0453 § 5.3 records the fingerprint case as raising; this story
converges it.

## Acceptance criteria

- [ ] With the signature inside an `EncryptedAssertion`, the embedded certificate is
      read from the decrypted assertion and goes through the comparisons
      `trustedCerts` already makes, with the same messages.
- [ ] `idpCertFingerprint` without `idpCert` works for that response.
- [ ] The decrypted copy is used only to pick the certificate. Identity is still read
      only from the bytes node-saml verified.
- [ ] Tests cover a matching certificate, a different certificate with the same key,
      and an expired and a renewed certificate that share a key.
- [ ] The matching README lines are removed.
