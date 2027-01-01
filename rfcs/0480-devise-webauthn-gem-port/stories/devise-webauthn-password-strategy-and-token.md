---
title: "Second step after the password, and `TwoFactorToken`"
status: in-progress
updated: 2026-12-31
rfc: "0480-devise-webauthn-gem-port"
cluster: devise-webauthn-core
packages:
  - devise-webauthn
deps:
  - "devise-webauthn-models"
deps-rfc: []
est-loc: 450
priority: null
pr: trails#12138
claim: "2026-12-31T23:30:31Z"
assignee: "devise-webauthn-password-strategy-and-token"
blocked-by: null
---

## Context

The gem replaces Devise's own `strategies/database_authenticatable.rb` by shipping a file at the same path. For a user with a
second factor it issues an encrypted token and stops, with a redirect or a 401 in JSON. The port swaps the class in
`Devise.Strategies` and `Warden.Strategies` when the package loads.

RFC sections: § 5 to § 7.

## Acceptance criteria

- [ ] The 6 examples of `two_factor_token_spec.rb` pass.
- [ ] With a second factor, a right password alone never signs in, for HTML, JSON and HTTP Basic.
- [ ] `after_database_authentication` is not called at that point, as upstream.
- [ ] A user without a second factor signs in as before, and the devise package's own strategy tests pass with this package loaded.
