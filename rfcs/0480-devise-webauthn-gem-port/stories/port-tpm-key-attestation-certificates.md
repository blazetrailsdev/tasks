---
title: "Port `tpm-key_attestation` 0.14.3: AIK certificates and vendor roots"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - tpm-key-attestation
deps:
  - "port-tpm-key-attestation-structures"
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "port-tpm-key-attestation-certificates"
blocked-by: null
---

## Context

`aik_certificate.rb` checks the version, empty subject, key usage and SAN of the TPM's certificate. The gem ships 25 vendor
root certificates.

RFC sections: § 3, § 7 and § 8.

## Acceptance criteria

- [ ] The 11 examples of `aik_certificate_spec.rb` pass.
- [ ] The 25 certificate files ship unchanged, are loaded only when TPM is used, and package size is recorded.
