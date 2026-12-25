---
title: "devise-gallery: install Devise and its plugins together, with a first account"
status: done
updated: 2026-12-25
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise", "devise-i18n", "devise-invitable", "devise-passwordless", "devise-security"]
deps: ["devise-gallery-app"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11858
claim: "2026-12-25T17:47:21Z"
assignee: "devise-gallery-loads-every-plugin"
blocked-by: null
closed-reason: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 2. This is the first app
to load all five Devise packages together. devise-invitable, devise-passwordless and
devise-security each patch Devise when they load, and no test covers the three at once.

Run `devise:install`, `devise-invitable:install`, `devise-security:install` and
`devise:passwordless:install`. Two of them write more than the app needs:

- `devise:install` writes a 320-line initializer, of which about 30 lines are settings.
- `devise-security:install` copies 17 locale files that the package already loads.

## Acceptance criteria

- [ ] The five Devise packages, `omniauth`, `omniauth-rails-csrf-protection`,
      `letter-opener` and `rails-email-validator` are in `package.json`, and the app boots
      with them. `devise-gallery-provider-setup-pages` adds omniauth-oauth2 and
      omniauth-openid.
- [ ] The initializers keep only the settings the app changes, each with a one-line reason.
      No locale file is copied.
- [ ] `signOutAllScopes` is false, and `mailer` is `Devise::Passwordless::Mailer`.
- [ ] Controllers outside the strict page override `isIgnorePasswordExpire` and
      `isIgnoreParanoidVerificationCode`.
- [ ] A `User` with `databaseAuthenticatable`, `registerable` and `validatable` can sign up,
      sign in and sign out. `devise-gallery-core-modules` adds the other modules.
- [ ] The layout shows who is signed in for each scope in `Devise.mappings`, with a
      sign-out for each.
- [ ] The README says why there are four account types.
- [ ] An integration test covers sign-up, sign-in and sign-out with every plugin loaded.

## Notes

If the packages conflict when loaded together, file the bug in that package's RFC with the
Ruby `file:line`. Do not work around it in the app without a story to remove the workaround.
