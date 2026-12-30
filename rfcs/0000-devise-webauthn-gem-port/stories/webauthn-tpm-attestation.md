---
title: "`tpm` attestation"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-attestation
packages:
  - webauthn
deps:
  - "port-tpm-key-attestation-verification"
  - "webauthn-packed-attestation"
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`attestation_statement/tpm.rb`, over the ported gem. Windows Hello uses this format.

RFC sections: § 3 to § 5, and § 9 for counts.

## Acceptance criteria

- [ ] The 27 examples of `tpm_spec.rb` and the matching cases of the response spec pass.
- [ ] A different nonce, public area, algorithm or root is refused, with a test for each.
