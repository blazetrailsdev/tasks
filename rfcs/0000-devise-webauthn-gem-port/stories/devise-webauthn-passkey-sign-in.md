---
title: "Passkey sign-in: strategy, options endpoint and routes"
status: draft
updated: 2026-12-30
rfc: "0000-devise-webauthn-gem-port"
cluster: devise-webauthn-core
packages:
  - devise-webauthn
deps:
  - "warden-awaits-strategy-validity"
  - "devise-webauthn-challenge-stores"
  - "devise-webauthn-models"
  - "webauthn-credential-with-assertion"
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`strategies/passkey_authenticatable.rb`, `passkey_authentication_options_controller.rb` and the route. The strategy
uses up the challenge first, finds the user by `userHandle`, requires user verification, then saves the count.

RFC sections: § 5 to § 7.

## Acceptance criteria

- [ ] The 10 and 2 examples of the two specs pass.
- [ ] A wrong signature, origin or RP ID, an old sign count, or no user verification does not sign in.
- [ ] The challenge store's `delete` is awaited before verification, and a test fails without it.
- [ ] A test fails if the `await` before `success!` is removed.
- [ ] The challenge is used up when verification fails too.
- [ ] A plain password sign-in does not run this strategy, with either store.
- [ ] A locked or unconfirmed user is refused.
