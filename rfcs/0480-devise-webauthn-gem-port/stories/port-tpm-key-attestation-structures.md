---
title: "Port `tpm-key_attestation` 0.14.3: TPM structures"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - tpm-key-attestation
deps:
  - "ruby-compat-openssl-certificate-readers"
deps-rfc: []
est-loc: 500
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "port-tpm-key-attestation-structures"
blocked-by: null
---

## Context

`tpm-key_attestation` (Apache-2.0, `6820e5d5d35ccd5a58ec59b04f7133a7a4ba5c0f`) reads the TPM's `S_ATTEST` and
`T_PUBLIC` structures with BinData: 378 Ruby lines, a spec helper and one spec. Depends on Open question 2.

RFC sections: § 3, § 7 and § 8.

## Acceptance criteria

- [ ] The package is pinned, enrolled and in `NOTICE` with the Apache-2.0 text.
- [ ] The 2 examples of `public_area_spec.rb` pass, reading bytes with a `DataView`.
- [ ] Truncated structures and unknown algorithm ids raise as in the gem.
