---
title: "devise-gallery: ask for the second factor after any way in"
status: in-progress
updated: 2027-01-02
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise", "devise-two-factor", "devise-webauthn", "website"]
deps:
  - devise-gallery-everything-account
deps-rfc: []
est-loc: 650
priority: null
pr: trails#12217
claim: "2027-01-02T12:51:48Z"
assignee: "devise-gallery-everything-second-step"
blocked-by: null
closed-reason: null
---

## Context

`devise-gallery-everything-account` refuses a sign-in that skipped the user's second factor. That turns away
a user who signs in only with GitHub and then turns codes on. This story asks for the second factor
instead, after any way in: password, magic link, OmniAuth, accepting an invitation and a password reset.

Neither two-factor gem does this. devise-two-factor reads the code from the password form. devise-webauthn
keeps a half-finished sign-in in the session and has a page for it
(`vendor/devise-webauthn/v0.6.0/lib/devise/strategies/database_authenticatable.rb:8-23`,
`packages/devise-webauthn/lib/strategies/database-authenticatable.ts`), but only after a password. Start
from that one.

A half-signed-in user has to count as signed out everywhere. devise-security's expired-password gate shows
the risk: it signs the user in and then guards pages, and Devise's own pages and JSON requests are
exempt (`packages/devise-security/lib/controllers/helpers.ts`). The `devise-plugins` audit of 2027-01-01 opened
the add-a-passkey page through a gate of that kind.

## Acceptance criteria

- [ ] After any first step, a user with a second factor is taken to a page that takes a code, a backup code
      or a security key, whichever they have. A passkey counts as both steps.
- [ ] Until then no scope is signed in: `currentUser` is null, and the account, edit, add-a-passkey and
      JSON routes answer as for a visitor.
- [ ] A half-finished sign-in does not end another session, set a remember-me cookie, or count for
      `trackable`. All of that happens after the second step.
- [ ] It expires after a few minutes, works once, and belongs to the browser session that started it. The
      session ID changes when the sign-in completes.
- [ ] Wrong codes count towards `lockable`, and a user locked or expired between the steps is refused.
- [ ] "Remember me" chosen at the first step applies once the second succeeds.
- [ ] A password reset or an accepted invitation takes effect, and then asks for the second factor.
- [ ] A provider's own second factor is not trusted in place of ours.
- [ ] The bypass tests of `devise-gallery-everything-account` now expect the second step where they expected a
      refusal. A sign-in from the app's own code is still refused or asked, never let in.
