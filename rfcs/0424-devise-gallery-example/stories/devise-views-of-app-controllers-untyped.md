---
title: "devise-views-of-app-controllers-untyped"
status: in-progress
updated: 2026-12-31
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12131
claim: "2026-12-31T18:59:45Z"
assignee: "devise-views-of-app-controllers-untyped"
blocked-by: null
closed-reason: null
---

## Context

After `bin/trails generate devise:views users` and
`bin/trails generate devise:controllers users`, `users/sessions/new.html.tse`
does not type-check: `resource`, `resourceName` and `deviseMapping` give
TS2349 "This expression is not callable".

The generated controller is `class SessionsController extends
Devise.SessionsController`. `templateScope` in
`packages/trails-tsc/lib/build-views.ts` reads `ViewAssigns` (and its
`devise/sessions` fallback for a mapping's `scopedPath`) only when the view has
no controller in the app. `controllerMembers` and `superclassOf` in the same
file skip members and superclasses declared in a `.d.ts`, so the helpers
`DeviseController` registers with `helper_method`
(`vendor/devise/v5.0.4/app/controllers/devise_controller.rb:11-14`) are lost.

Found in review of trails#12109.

## Acceptance criteria

- With `this.deviseFor("users")`, the output of `devise:views users` together
  with `devise:controllers users` type-checks under `bin/trails build`.
- A test type-checks both outputs together and fails without the change.
