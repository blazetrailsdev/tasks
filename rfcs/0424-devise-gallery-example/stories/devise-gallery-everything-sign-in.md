---
title: "devise-gallery: one sign-in page with every way in"
status: in-progress
updated: 2027-01-02
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise", "devise-passwordless", "website"]
deps:
  - devise-gallery-everything-account
  - devise-gallery-everything-identities
  - devise-gallery-everything-second-step
deps-rfc: []
est-loc: 650
priority: null
pr: trails#12229
claim: "2027-01-02T19:31:32Z"
assignee: "devise-gallery-everything-sign-in"
blocked-by: null
closed-reason: null
---

## Context

`devise-gallery-everything-account` adds an account type with modules from every plugin. This story adds
its pages, and one sign-in page that offers every way in.

Two gems ship `devise/sessions/new`, and the one loaded last wins. devise-i18n's has no passkey button,
and devise-webauthn's is not translated. So this account type needs its own view under scoped views,
as `examples/devise-gallery/config/initializers/devise.ts` already turns on.

devise-passwordless has its own sessions controller, whose `create` only sends a link
(`vendor/devise-passwordless/v1.1.0/app/controllers/devise/passwordless/sessions_controller.rb:2-22`). On
the shared route it breaks passwords and passkeys. Its README uses a second `devise_for` in a
namespace, which makes a second scope, so `currentUser` is not set after that sign-in. A separate
action that sends the link avoids both.

The `devise-plugins` audit of 2027-01-01 ran a 24-step flow on one user, in Ruby and in trails, at request
level: invitation with password rules, password + code, a reused code, a backup code, the session
limit, a passkey, refused magic link and OmniAuth, an expired password, a reset, remember-me, an expired
account and a lock.

## Acceptance criteria

- [ ] The sign-in page offers password with a code, magic link, passkey, "Sign in with Developer" and each
      provider with keys set, and is translated in all five languages.
- [ ] Asking for a magic link uses its own action. Following the link signs in to the same scope, and a
      user with a second factor is then asked for it.
- [ ] The account page turns codes on and off, adds and removes passkeys, keys and provider logins,
      and shows which checks apply to the account.
- [ ] A user with an expired password and no password they know can get out through a password reset.
- [ ] The page has a table of each way in and the checks it skips, and says which come from upstream.
- [ ] An integration test runs the 24-step flow over HTTP, with the second step where the audit had a refusal.
- [ ] The playground smoke test covers sign-in with password + code and with a passkey in Chromium.
- [ ] The gallery's README says when one model is a good idea, and that separate account types are the
      safer default.
