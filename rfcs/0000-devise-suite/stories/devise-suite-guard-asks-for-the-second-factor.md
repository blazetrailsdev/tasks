---
title: "devise-suite: the guard asks for the second factor instead of refusing"
status: draft
updated: 2027-01-01
rfc: "0000-devise-suite"
cluster: guard
packages: ["devise-suite"]
deps: ["devise-suite-second-factor-guard", "devise-gallery-everything-second-step"]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The RFC's Design § 2. `devise-suite-second-factor-guard` refuses a sign-in that skipped the second factor. That
turns away a user who signs in only with a provider or a magic link and then turns codes on.
`devise-gallery-everything-second-step` holds the first version of the second step, for one account type.

## Acceptance criteria

- [ ] After any first step, a user with a second factor goes to a page that takes a code, a backup code or a
      security key, whichever they have and the app has installed.
- [ ] Until it succeeds the scope is signed out on every route, Devise's own pages and JSON included.
- [ ] The half-finished sign-in expires, works once, and is bound to its browser session. The session ID
      changes when it completes.
- [ ] "Remember me", session limits and `trackable` act only after the second step.
- [ ] Wrong codes count towards `lockable`. A user locked or expired between the steps is refused.
- [ ] A JSON request gets a `401` that says a second factor is needed, and can complete it with JSON.
- [ ] It works for two scopes in one browser without mixing them.
- [ ] An app can set a scope to refuse instead.
