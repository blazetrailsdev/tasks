---
title: "devise-gallery: one account type with every plugin's modules"
status: in-progress
updated: 2027-01-01
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise", "website"]
deps:
  - two-factor-strategies-run-the-security-key-step
  - devise-password-readers-on-the-model-class
  - devise-gallery-passkeys
  - devise-gallery-security-keys
deps-rfc: []
est-loc: 600
priority: null
pr: trails#12183
claim: "2027-01-01T17:29:30Z"
assignee: "devise-gallery-page-titles"
blocked-by: null
closed-reason: null
---

## Context

The gallery gives each plugin its own account type (`examples/devise-gallery/app/models/`). The
`devise-plugins` audit of 2027-01-01 showed that one model can hold modules from every plugin, in Ruby
and in trails. It needs app code to be safe. This story adds that account type with its security code.
`devise-gallery-everything-sign-in` adds its pages.

**Modules (21):** `twoFactorAuthenticatable`, `twoFactorBackupable`, `secureValidatable`, `invitable`,
`magicLinkAuthenticatable`, `passkeyAuthenticatable`, `webauthnTwoFactorAuthenticatable`, `rememberable`,
`omniauthable`, `recoverable`, `registerable`, `confirmable`, `lockable`, `timeoutable`, `trackable`,
`passwordExpirable`, `passwordArchivable`, `sessionLimitable`, `expirable`, `securityQuestionable`,
`paranoidVerification`. `databaseAuthenticatable` and `validatable` stay out, since plugins replace them.

**Without app code**, magic links, OmniAuth, accepting an invitation and a password reset sign in without
the second factor, and magic links switch password rules off. Ruby does the same. The code that fixed
it, run on both sides:

- `isPasswordRequired` on the model is true for a new record, when `password` or `passwordConfirmation`
  is set, and while accepting an invitation.
- `isSecondFactorEnabled` is false when codes are on, so a code app counts instead of a key.
- `signInAfterResetPassword: false`.
- A `prependAfterSetUser({ except: "fetch" })` hook. For a user with a second factor it lets in only the
  strategies that proved one, a passkey, and a remember-me cookie. Anything else is signed out with a
  message.

Devise allows `omniauthable` on one model only, unless the path prefix is set
(`vendor/devise/v5.0.4/lib/devise/rails/routes.rb:487-496`), and `User` has it.

## Acceptance criteria

- [ ] An `Everything` account type holds the modules above, with its migration, routes and seeds. Seeds do
      not create it in production.
- [ ] Either it or `User` is `omniauthable` without breaking "Sign in with Developer". If both cannot be,
      the page says why, and the OmniAuth row below is tested through a custom callback.
- [ ] The hook acts on this account type only, and every other account type's tests still pass unchanged.
- [ ] Tests cover password, password + code, backup code, magic link, passkey, OmniAuth, invitation, reset
      and remember-me. Each runs for a user with codes, with a key, locked, unconfirmed, with an expired
      password and with an expired account.
- [ ] A refused sign-in does not end the user's session in another browser.
- [ ] Turning a second factor on ends existing remember-me cookies.
- [ ] `maximumAttempts` allows for each bad sign-in counting twice, and a magic link does not lock the
      account.
