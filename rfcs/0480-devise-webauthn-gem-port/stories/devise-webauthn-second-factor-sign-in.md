---
title: "Second-factor sign-in with a security key"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: devise-webauthn-core
packages:
  - devise-webauthn
deps:
  - "devise-webauthn-passkey-sign-in"
  - "devise-webauthn-password-strategy-and-token"
deps-rfc: []
est-loc: 700
priority: null
pr: trails#12138
claim: "2026-12-31T23:30:34Z"
assignee: "devise-webauthn-second-factor-sign-in"
blocked-by: null
---

## Context

`strategies/webauthn_two_factor_authenticatable.rb`, `two_factor_authentications_controller.rb` and
`security_key_authentication_options_controller.rb`. The strategy runs only when named.

RFC sections: § 5 to § 7.

## Acceptance criteria

- [ ] The 24 and 2 examples of the two specs pass.
- [ ] Another user's credential, or a mismatched `userHandle`, is refused.
- [ ] The strategy does not run on any other endpoint.
- [ ] A token that has expired, was changed or belongs to another scope is refused.
- [ ] A test fails if the `await` before `success!` is removed.
