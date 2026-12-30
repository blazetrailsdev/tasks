---
title: "devise-view-helpers-untyped-in-app-views"
status: in-progress
updated: 2026-12-30
rfc: "0424-devise-gallery-example"
cluster: null
packages:
  - "devise"
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12088
claim: "2026-12-30T21:17:32Z"
assignee: "devise-install-readme-flash-snippet-needs-await"
blocked-by: null
closed-reason: null
---

## Context

`examples/twitter-clone` (trails#11502) runs `devise:views` and builds with
`trails build --no-check`. With type checking on, the generated
`app/views/devise/**` fail with ~93 errors, all from helpers and constants the
view type environment does not know:

- `DeviseHelper` / `Devise::Controllers::Helpers` helper methods `resource`,
  `resourceName`, `resourceClass`, `deviseMapping`, `controllerName`, and the
  `minimumPasswordLength` ivar the registrations controller sets (TS2349 "not
  callable" / TS2339 on `View`).
- `Devise::Controllers::UrlHelpers` (`packages/devise/lib/controllers/url-helpers.ts`):
  `registrationPath`, `sessionPath`, `passwordPath`, `confirmationPath`,
  `unlockPath`, the `new*Path` helpers, `omniauthAuthorizePath`.
- Constants the templates name (`ActiveSupport`, `I18n`, `OmniAuth` in
  `shared/_links.html.tse`), typed as possibly undefined.

These are fixed names, not generated per mapping. The per-mapping helpers
(`currentUser`, `isUserSignedIn`, ...) are `devise-per-mapping-helpers-untyped`.

## Acceptance criteria

- `bin/trails generate devise:views` in an app, then `bin/trails build` with
  type checking, reports no error from `app/views/devise/**` that names a
  helper or constant listed above.
- A test in `packages/devise` type-checks a generated view against the view
  type environment and fails without the change.
