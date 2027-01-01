---
title: "The Devise plugin READMEs warn about combining them"
status: in-progress
updated: 2027-01-01
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise-passwordless", "devise-two-factor", "devise-security", "devise-webauthn"]
deps:
  - two-factor-strategies-run-the-security-key-step
  - devise-password-readers-on-the-model-class
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12183
claim: "2027-01-01T17:29:30Z"
assignee: "devise-gallery-page-titles"
blocked-by: null
closed-reason: null
---

## Context

Our package READMEs each describe one plugin, and `devise-passwordless` and `devise-security` have none.
The `devise-plugins` audit of 2027-01-01 found conflicts that show only when two are on one model. Some are already covered: two-factor with
`databaseAuthenticatable`, the ways in that skip a second factor (`packages/devise-webauthn/README.md:5-25`),
and double lock counting (`packages/devise-two-factor/README.md:233`). These are not:

- **Magic links switch password rules off.** devise-passwordless always defines `password_required?` as
  `false` (`vendor/devise-passwordless/v1.1.0/lib/devise/models/magic_link_authenticatable.rb:15-19`).
  Its README says "all password validations will still run". A one-letter password passed, and an
  invitation was accepted with no password.
- **A magic link can lock the account** when the code strategies are first in the list, as the
  devise-two-factor README tells you to put them. A user with 3 of 5 failures was locked.
- **The sign-in page comes from whichever gem loads last**, devise-i18n or devise-webauthn.
- **OmniAuth skips password expiry** unless the callback passes `event: "authentication"`, since
  devise-security marks the session in `after_authentication`
  (`vendor/devise-security/v0.18.0/lib/devise-security/hooks/password_expirable.rb:5`).
- **The expiry and paranoid-code checks leave gaps.** Devise's own pages and JSON requests are exempt
  (`packages/devise-security/lib/controllers/helpers.ts`).

## Acceptance criteria

- [ ] The READMEs of `devise-passwordless`, `devise-two-factor`, `devise-security` and `devise-webauthn`
      cover the points above that belong to them, each with its workaround.
- [ ] `packages/devise-passwordless/README.md` and `packages/devise-security/README.md` exist.
- [ ] Each says that the behavior is the gem's own, where it is.
- [ ] Every workaround shown has been run in a trails app.
