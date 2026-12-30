---
title: "Port `tpm-key_attestation` 0.14.3: structures and certificates"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - tpm-key-attestation
deps:
  - "ruby-compat-openssl-certificate-readers"
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`tpm-key_attestation` (Apache-2.0, `6820e5d5d35ccd5a58ec59b04f7133a7a4ba5c0f`) reads the TPM's `S_ATTEST` and
`T_PUBLIC` structures with BinData and ships 25 vendor root certificates. Depends on Open question 4.

## Acceptance criteria

- [ ] The package is pinned, enrolled and in `NOTICE` with the Apache-2.0 text.
- [ ] The structure specs pass, reading bytes with a `DataView`.
- [ ] The 25 certificate files ship unchanged, are loaded only when TPM is used, and package size is recorded.
