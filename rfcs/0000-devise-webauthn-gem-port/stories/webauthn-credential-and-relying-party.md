---
title: "`Credential`, `PublicKeyCredential` and relying-party verification"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: webauthn-core
packages:
  - webauthn
deps:
  - "webauthn-assertion-response"
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`credential.rb`, `public_key_credential.rb`, `public_key_credential_with_{attestation,assertion}.rb`, and
`RelyingParty#verify_registration` / `#verify_authentication`. `public_key_credential.rb:41-52` raises
`InvalidChallengeError` for a challenge that is not a String, and plain errors for a bad type or id.

## Acceptance criteria

- [ ] The 6, 14, 18 and 35 examples of the four specs pass.
- [ ] `"invalid type"` and `"invalid id"` are plain errors, not `WebAuthn::Error`, as in the gem.
- [ ] `verify_authentication` awaits its block, so the block may load the stored credential.
- [ ] All three encodings work: base64url, base64 and none.
- [ ] A registration and sign-in made in Ruby with the gem's fake client verify on trails, from a committed fixture.
