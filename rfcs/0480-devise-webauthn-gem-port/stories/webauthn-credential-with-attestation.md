---
title: "`Credential.from_create` and `PublicKeyCredentialWithAttestation`"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-attestation-response"
  - "webauthn-request-options"
deps-rfc: []
est-loc: 450
priority: null
pr: trails#12118
claim: "2026-12-31T15:22:18Z"
assignee: "webauthn-credential-with-attestation"
blocked-by: null
---

## Context

`credential.rb`, `public_key_credential.rb` and `public_key_credential_with_attestation.rb`.
`public_key_credential.rb:41-52` raises `InvalidChallengeError` for a challenge that is not a String, and plain errors for a bad type or id.

RFC sections: § 3 to § 5.

## Acceptance criteria

- [ ] The 3 `.from_create` examples of `credential_spec.rb` and the 14 of `public_key_credential_with_attestation_spec.rb` pass.
- [ ] `"invalid type"` and `"invalid id"` are plain errors, not `WebAuthn::Error`, as in the gem.
- [ ] All three encodings work: base64url, base64 and none.
- [ ] `verify` is synchronous and returns the gem's value.
