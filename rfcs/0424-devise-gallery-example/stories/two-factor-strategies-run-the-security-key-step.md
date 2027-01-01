---
title: "A user with codes and a security key is never asked for the key"
status: in-progress
updated: 2027-01-01
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise-two-factor", "devise-webauthn"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12173
claim: "2027-01-01T17:34:16Z"
assignee: "two-factor-strategies-run-the-security-key-step"
blocked-by: null
closed-reason: null
---

## Context

A model with `twoFactorAuthenticatable` and `webauthnTwoFactorAuthenticatable` never asks for the
security key. A password signs the user in, with the code if codes are on. Ruby sends them to the
security-key page. This is a sign-in bypass.

In Ruby, devise-webauthn ships `devise/strategies/database_authenticatable.rb` at Devise's own load
path, so `Devise::Strategies::DatabaseAuthenticatable` is its class, with the key step
(`vendor/devise-webauthn/v0.6.0/lib/devise/strategies/database_authenticatable.rb:8-23`). The
devise-two-factor strategies inherit from that constant
(`vendor/devise-two-factor/v6.4.1/lib/devise_two_factor/strategies/two_factor_authenticatable.rb:3`,
`two_factor_backupable.rb:3`), so they get the step too.

Ours import Devise's original class
(`packages/devise-two-factor/lib/strategies/two-factor-authenticatable.ts:2,20`,
`packages/devise-two-factor/lib/strategies/two-factor-backupable.ts:2,17`), which
`packages/devise-webauthn/lib/strategies/database-authenticatable.ts` does not change. RFC 0480 § 6
records the difference.

The `devise-plugins` audit of 2027-01-01 ran one model with every plugin through 9 ways in and 8
account states, in Ruby and in trails. This was the only cause of a different result. Pointing both
strategies' prototypes at `Strategies.get("databaseAuthenticatable")` made every cell match.

Ruby fails to boot when devise-two-factor loads before devise-webauthn. trails boots in either order,
so a fix that reads the parent class at import time would bring the bypass back without an error for
one of the two orders.

## Acceptance criteria

- [ ] On a model with both modules and a registered security key, a right password does not sign in. It
      leads to the security-key page, and so do password + code and password + backup code.
- [ ] That holds whichever of the two packages an app imports first. A test covers both orders.
- [ ] Without `devise-webauthn`, the strategies behave as they do today.
- [ ] The new tests fail on the code before the fix.
- [ ] `packages/devise-webauthn/README.md` no longer says not to list the two modules together. It says
      that a user with both is asked for both, and that a backup code does not replace a lost key.
