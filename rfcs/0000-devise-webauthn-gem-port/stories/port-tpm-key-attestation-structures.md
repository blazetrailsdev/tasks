---
title: "Port `tpm-key_attestation` 0.14.3: TPM structures"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - tpm-key-attestation
deps:
  - "ruby-compat-openssl-certificate-readers"
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`tpm-key_attestation` (Apache-2.0, `6820e5d5d35ccd5a58ec59b04f7133a7a4ba5c0f`) reads the TPM's `S_ATTEST` and
`T_PUBLIC` structures with BinData: 378 Ruby lines, a spec helper and one spec. Depends on Open question 4.

RFC sections: § 3 to § 5, and § 9 for counts.

## Acceptance criteria

- [ ] The package is pinned, enrolled and in `NOTICE` with the Apache-2.0 text.
- [ ] The 2 examples of `public_area_spec.rb` pass, reading bytes with a `DataView`.
- [ ] Truncated structures and unknown algorithm ids raise as in the gem.
