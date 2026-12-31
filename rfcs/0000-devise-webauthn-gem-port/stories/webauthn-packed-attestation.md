---
title: "`packed` attestation, and certificate chains per relying party"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - webauthn
deps:
  - "webauthn-attestation-response"
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`attestation_statement/packed.rb` and the chain code in `base.rb:104-174`. Finder objects give the roots for
each relying party. ruby-compat's `X509.Store` was checked: no roots or a wrong root refuses, the right root accepts.

RFC sections: § 3, § 7 and § 8.

## Acceptance criteria

- [ ] The 21 examples of `packed_spec.rb` and the packed cases of the response spec pass.
- [ ] The rest of `AttestationStatement::Base` is ported: certificates, chains, roots and `valid_signature?`. A certificate from an unknown CA is refused with no roots, and with other roots.
- [ ] Two relying parties with different roots, verifying at the same time, do not affect each other.
- [ ] A corrupt signature raises `OpenSSL.PKey.PKeyError`, as the spec expects.
- [ ] No network request is made, even when the certificate names a CRL.
