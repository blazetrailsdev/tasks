---
title: "Port `tpm-key_attestation` 0.14.3: verification"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - tpm-key-attestation
deps:
  - "port-tpm-key-attestation-structures"
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`TPM::KeyAttestation` and `TPM::CertifyValidator`: signature, nonce, name and certificate chain. The gem
verifies through `openssl-signature_algorithm`, which ruby-compat's `OpenSSL` replaces.

## Acceptance criteria

- [ ] All 47 examples pass.
- [ ] The chain is checked against the given roots, and no roots refuses.
- [ ] Certificate requirements (version, empty subject, key usage, SAN) match the gem's.
