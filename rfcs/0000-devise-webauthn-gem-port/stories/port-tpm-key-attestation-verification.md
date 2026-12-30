---
title: "Port `tpm-key_attestation` 0.14.3: verification"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - tpm-key-attestation
deps:
  - "port-tpm-key-attestation-certificates"
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`key_attestation.rb` and `certify_validator.rb`: signature, nonce, name and certificate chain, with a 522-line spec. The gem
verifies through `openssl-signature_algorithm`, which ruby-compat's `OpenSSL` replaces.

RFC sections: § 3 to § 5, and § 9 for counts.

## Acceptance criteria

- [ ] The 34 examples of `key_attestation_spec.rb` pass.
- [ ] The chain is checked against the given roots, and no roots refuses.
