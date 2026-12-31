---
title: "`AuthenticatorAssertionResponse`"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-attestation-response"
deps-rfc: []
est-loc: 500
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "webauthn-assertion-response"
blocked-by: null
---

## Context

`authenticator_assertion_response.rb:40-60` runs the shared checks, then the signature, then the sign count.

RFC sections: § 3 to § 5.

## Acceptance criteria

- [ ] `authenticator_assertion_response_spec.rb:1-328,634-640` passes, with its shared examples used 28 times. The top-origin table (329-602) is in `webauthn-top-origin-checks`, and the migrated U2F credential (604-632) is in `webauthn-fido-u2f-and-apple-attestation`.
- [ ] A bad signature with a bad count raises `SignatureVerificationError`.
- [ ] The count must rise unless both values are 0. A stored `0n` and a stored `0` behave the same.
- [ ] `verify` and `valid?` are synchronous, and `valid?` is `false` for a wrong signature.
- [ ] A malformed ECDSA signature raises `PKeyError` from both, as in the gem.
