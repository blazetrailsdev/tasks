---
title: "Port `tpm-key_attestation` 0.14.3: verification"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - tpm-key-attestation
deps:
  - "port-tpm-key-attestation-certificates"
deps-rfc: []
est-loc: 700
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "port-tpm-key-attestation-verification"
blocked-by: null
---

## Context

`key_attestation.rb` and `certify_validator.rb`: signature, nonce, name and certificate chain, with a 522-line spec. The gem
verifies through `openssl-signature_algorithm`, which ruby-compat's `OpenSSL` replaces.

RFC sections: § 3, § 7 and § 8.

## Acceptance criteria

- [ ] The 34 examples of `key_attestation_spec.rb` pass.
- [ ] The chain is checked against the given roots, and no roots refuses.
