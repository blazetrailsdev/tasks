---
title: "ruby-compat: X509 Certificate/CRL#verify supports RSA-PSS"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: new feature"
---

## Context

`_verifySigned` (`packages/ruby-compat/lib/openssl.ts`, trails#11222) verifies only RSA PKCS#1 v1.5
and ECDSA signatures; an RSA-PSS (`rsassaPss`) signed certificate or CRL raises `CertificateError`
/ `CRLError` from `verify`, where MRI's `ossl_x509_verify` (`vendor/ruby/v3.3.11/ext/openssl/ossl_x509cert.c:553-571`)
answers true/false. `RSA#verifyPss` already exists in the same file.

## Acceptance criteria

- `Certificate#verify` / `CRL#verify` read the RSASSA-PSS parameters (hash, MGF1 hash, salt length)
  and verify through `RSA#verifyPss`.
- `StoreContext#verify` of an RSA-PSS chain answers true/false instead of raising.
