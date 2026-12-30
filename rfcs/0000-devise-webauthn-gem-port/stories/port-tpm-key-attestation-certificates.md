---
title: "Port `tpm-key_attestation` 0.14.3: AIK certificates and vendor roots"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - tpm-key-attestation
deps:
  - "port-tpm-key-attestation-structures"
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`aik_certificate.rb` checks the version, empty subject, key usage and SAN of the TPM's certificate. The gem ships 25 vendor
root certificates.

RFC sections: § 3 to § 5, and § 9 for counts.

## Acceptance criteria

- [ ] The 11 examples of `aik_certificate_spec.rb` pass.
- [ ] The 25 certificate files ship unchanged, are loaded only when TPM is used, and package size is recorded.
