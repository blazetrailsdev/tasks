---
title: "devise-scoped-views-untyped"
status: in-progress
updated: 2026-12-31
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12109
claim: "2026-12-31T04:30:29Z"
assignee: "devise-group-helpers-untyped"
blocked-by: null
closed-reason: null
---

## Context

`bin/trails generate devise:views users` copies the views to
`app/views/users/**` (`vendor/devise/v5.0.4/lib/generators/devise/views_generator.rb:22-34`),
where `config.scopedViews` reads them. They do not type-check: `ViewAssigns`
is keyed by `devise/sessions`, `devise/mailer` and so on
(`packages/devise/lib/app/controllers/devise-controller.ts`,
`packages/devise/lib/mailers/helpers.ts:38-42`), and `templateScope` in
`packages/trails-tsc/lib/build-views.ts` looks a view up by its own prefix
(`users/sessions`), so `resource`, `resourceName`, `deviseMapping`,
`controllerName`, `email` and `token` are unknown (TS2349 / TS2339). The
unscoped views type-check (`devise-view-types.trails.test.ts`).

`build-views.ts` already reads `Devise.mappings` in `deviseMappings()`; a
mapping's `scopedPath` is the prefix `DeviseController._prefixes` uses.

## Acceptance criteria

- With `this.deviseFor("users")`, the output of
  `bin/trails generate devise:views users` type-checks under `bin/trails build`.
- A test type-checks the scoped views and fails without the change.
