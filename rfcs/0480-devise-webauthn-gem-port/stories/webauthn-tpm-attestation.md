---
title: "`tpm` attestation"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - webauthn
deps:
  - "port-tpm-key-attestation-verification"
  - "webauthn-packed-attestation"
deps-rfc: []
est-loc: 650
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "webauthn-tpm-attestation"
blocked-by: null
---

## Context

`attestation_statement/tpm.rb`, over the ported gem. Windows Hello uses this format.

RFC sections: § 3, § 7 and § 8.

## Acceptance criteria

- [ ] The 27 examples of `tpm_spec.rb` and the matching cases of the response spec pass.
- [ ] A different nonce, public area, algorithm or root is refused, with a test for each.
