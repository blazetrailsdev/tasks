---
title: "devise-suite: refuse a sign-in that skipped the second factor"
status: draft
updated: 2027-01-01
rfc: "0490-devise-suite"
cluster: guard
packages: ["devise-suite"]
deps: ["devise-suite-package-and-boot-check"]
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The RFC's Design § 2. Each two-factor gem checks only inside its password strategy, so magic links,
OmniAuth, accepting an invitation and a password reset go around it
(`packages/devise-webauthn/README.md:5-25`). `devise-gallery-everything-account` holds the first version of
this hook. This story refuses those sign-ins. `devise-suite-guard-asks-for-the-second-factor` then asks instead.

## Acceptance criteria

- [ ] An app turns the guard on for a scope. Other scopes are not affected.
- [ ] For a user with codes or a key, these are refused: magic link, OmniAuth with and without the event,
      invitation, reset, and the app's own `signIn(user)`.
- [ ] Password + code, a backup code, a security key and a passkey sign in.
- [ ] A refused sign-in does not end another session, set a remember-me cookie, or count as a sign-in for
      `trackable`.
- [ ] Turning on a second factor ends remember-me cookies set before it, by clearing `remember_created_at`. Tests
      cover codes turned on, a key added, and an app with its own `isSecondFactorRequired()` that calls the
      package's method.
- [ ] The README tells an app with existing users to clear `remember_created_at` for the scope once every process
      runs the guard. A test shows a cookie from an earlier magic link getting in before that and refused after.
- [ ] Sessions already open then stay open. A test shows it, and the README says so.
- [ ] Turning the guard on satisfies the boot check's guard rule for that scope.
- [ ] A failed strategy that ran before a refused `signIn(user)` in the same request does not get it let in.
- [ ] A scope without a second-factor module does no extra query.
