---
title: "Parity closeout, READMEs and an upgrade note from Rails"
status: done
updated: 2027-01-01
rfc: "0480-devise-webauthn-gem-port"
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
  - "cbor-buffer-io-and-streaming"
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12191
claim: "2027-01-01T23:02:39Z"
assignee: "cbor-port-upstream-skip-fixes-when-released"
blocked-by: null
---

## Context

The last step: the numbers in the RFC's Verification section, and the warnings its § 7 promises.

RFC sections: § 7 and § 8.

## Acceptance criteria

- [ ] `parity:api`, `parity:test` and `parity:promises` match the RFC's Verification section.
- [ ] The READMEs cover the challenge stores, cross-origin frames, the ways in that skip the second factor, and not listing `devise-two-factor`'s strategy with this one.
- [ ] A database written by the Rails gems is used on trails: a passkey signs in with no change to the row.
- [ ] Every new package has a backlog RFC, and every open deviation has a story.
