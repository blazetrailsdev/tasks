---
title: "`Credential` and `PublicKeyCredentialWithAttestation`"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-attestation-response"
  - "webauthn-request-options"
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`credential.rb`, `public_key_credential.rb` and `public_key_credential_with_attestation.rb`.
`public_key_credential.rb:41-52` raises `InvalidChallengeError` for a challenge that is not a String, and plain errors for a bad type or id.

RFC sections: § 3 to § 6.

## Acceptance criteria

- [ ] The 6 and 14 examples of the two specs pass.
- [ ] `"invalid type"` and `"invalid id"` are plain errors, not `WebAuthn::Error`, as in the gem.
- [ ] All three encodings work: base64url, base64 and none.
- [ ] `verify` awaits the response's own `verify`, and a test fails without it.
