---
title: "Parity closeout, READMEs and an upgrade note from Rails"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: devise-webauthn-close
packages:
  - webauthn
  - devise-webauthn
deps:
  - "devise-webauthn-system-tests"
  - "devise-webauthn-json-api-tests"
  - "devise-webauthn-security-regression-tests"
  - "webauthn-fido-u2f-and-apple-attestation"
  - "webauthn-android-key-attestation"
  - "webauthn-tpm-attestation"
  - "webauthn-relying-party-verification"
  - "webauthn-top-origin-checks"
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

The last step: the numbers in the RFC's Verification section, and the warnings its § 8 promises.

RFC sections: § 8 and § 9.

## Acceptance criteria

- [ ] `parity:api`, `parity:test` and `parity:promises` match the RFC's Verification section.
- [ ] The READMEs cover the challenge stores, cross-origin frames, the ways in that skip the second factor, and not listing `devise-two-factor`'s strategy with this one.
- [ ] A database written by the Rails gems is used on trails: a passkey signs in with no change to the row.
- [ ] Both package backlogs exist, and every open deviation has a story.
