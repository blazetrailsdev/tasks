---
title: "devise-view-helpers-untyped-in-app-views"
status: draft
updated: 2026-12-16
rfc: "0000-twitter-clone-full"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`examples/twitter-clone` runs `devise:views` and builds with `trails build`.
With type checking on, the generated `app/views/devise/**` fail with ~93
errors, and an application layout using a per-mapping helper fails the same
way. All of them are helpers Devise makes available to views but that the
view type environment does not know:

- `DeviseHelper` / `Devise::Controllers::Helpers` helper methods:
  `resource`, `resourceName`, `resourceClass`, `deviseMapping`,
  `minimumPasswordLength` (an ivar the controller sets), `controllerName`
  (TS2349 "not callable" / TS2339 on `View`).
- `Devise::Controllers::UrlHelpers` (`packages/devise/lib/controllers/url-helpers.ts`):
  `registrationPath`, `sessionPath`, `passwordPath`, `confirmationPath`,
  `unlockPath`, `new*Path`, `omniauthAuthorizePath`.
- The per-mapping helpers `deviseFor("users")` defines
  (`define_helpers`, `vendor/devise/v5.0.4/lib/devise/controllers/helpers.rb:112-138`):
  `currentUser`, `isUserSignedIn`, `userSession`, `authenticateUserBang`.
  These are untyped on controllers too; the example declares them on its
  `ApplicationController` by hand.
- Constants the templates name (`ActiveSupport`, `I18n`, `OmniAuth` in
  `shared/_links.html.tse`) are typed as possibly undefined.

The example builds with `trails build --no-check` until this lands.

## Acceptance criteria

- `bin/trails generate devise:views` in an app, then `bin/trails build`
  (with type checking), reports no errors from `app/views/devise/**`.
- A layout calling `isUserSignedIn()` / `currentUser()` type-checks.
- `examples/twitter-clone`'s `build` script drops `--no-check`.
