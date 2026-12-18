---
title: "x509-store-context-matches-akid-to-skid"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: fails closed; feature"
---

## Context

trails#11222's `StoreContext` (`packages/ruby-compat/lib/openssl.ts`, `_findIssuer` and the
self-signed test in `_buildChain`) picks issuers by subject name alone. OpenSSL's
`X509_check_issued` also compares the child's authorityKeyIdentifier with the candidate's
subjectKeyIdentifier, and decides self-signed status the same way. So two same-DN roots during a
key rotation, or a self-issued rollover intermediate, verify `true` in Ruby
(`vendor/ruby/v3.3.11/ext/openssl/ossl_x509store.c:619-636`) but fail closed in the port with
"certificate signature failure".

## Acceptance criteria

- `_findIssuer` skips a candidate whose SKID differs from the child's AKID keyIdentifier, where
  both are present.
- A self-issued certificate whose AKID does not match its own SKID is not treated as self-signed.
- ruby-compat tests cover a same-DN key rotation and a self-issued rollover intermediate.
