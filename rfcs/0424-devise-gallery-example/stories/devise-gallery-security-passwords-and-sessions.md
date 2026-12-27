---
title: "devise-gallery: the strict account's password, session and expiry rules"
status: in-progress
updated: 2026-12-27
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise-security", "rails-email-validator"]
deps: ["devise-gallery-loads-every-plugin", "playground-boots-devise"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11926
claim: "2026-12-27T04:18:32Z"
assignee: "devise-gallery-security-passwords-and-sessions"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2 and 3. `secureValidatable`, `passwordExpirable`, `passwordArchivable`,
`sessionLimitable` and `expirable`, from `packages/devise-security/lib/models/`.

`secureValidatable` validates email through a constant named `EmailValidator`
(`models/secure-validatable.ts`), which `@blazetrails/rails-email-validator` provides. When
`sessionLimitable` finds a mismatch it clears the whole session
(`hooks/session-limitable.ts`), which signs out the other scopes too.

`Admin` has no sign-up page, since it does not list `registerable`. It is seeded instead
(RFC § Design 2).

## Acceptance criteria

- [ ] `db/seeds.ts` creates one `Admin`. The strict page shows its email
      and password. In production the seeds create no `Admin`, and a test covers that.
- [ ] "Reset this account" puts it back as seeded: password, password history, lock,
      expiry dates and session id. It works while signed out or locked out, since every
      step below can leave the visitor unable to sign in. Seeding and the button share one
      method.
- [ ] The button clears the password history before it sets the password, or
      `passwordArchivable` refuses the original one. Its route is not drawn in production.
- [ ] Weak passwords, a password equal to the email, the current password and the last 5
      passwords are each refused with the gem's message. The page lists the rules.
- [ ] "Expire my password" sends the next page to the password-expired form. A new
      password returns the visitor to where they were.
- [ ] While the password is expired, every other gallery page still works.
- [ ] "Sign in on another device" ends this session on the next click, with the gem's
      message. The page says this signs out the other account types as well.
- [ ] "Expire my account" signs out, and the next sign-in is refused. "Reset this account"
      brings it back.
- [ ] Seeded accounts sign in on the day the playground image is opened, however old the
      image is.
- [ ] Integration tests cover each rule, and a reset after a changed password, a lock and
      an expiry. The session test uses two separate sessions as well as the
      button.
