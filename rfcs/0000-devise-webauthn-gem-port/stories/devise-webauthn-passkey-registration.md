---
title: "Passkey registration and removal"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: devise-webauthn-core
packages:
  - devise-webauthn
deps:
  - "devise-webauthn-challenge-stores"
  - "devise-webauthn-views-and-helpers"
  - "webauthn-credential-with-attestation"
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`passkeys_controller.rb` and `passkey_registration_options_controller.rb`, with HTML and JSON answers. The controller
uses up the challenge in an `ensure`.

RFC sections: § 5 to § 7.

## Acceptance criteria

- [ ] The 18 and 6 examples of the two specs pass.
- [ ] The `ensure` step is awaited, and a second request with the same response is refused.
- [ ] A failed verification saves nothing, and a test fails without the `await`.
- [ ] A user cannot remove another user's passkey.
