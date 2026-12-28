---
title: "engine-controllers-drop-host-route-helper-types"
status: draft
updated: 2026-12-23
rfc: "0472-without-casts-app-type-checking"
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

Rails includes a namespace's url helpers _instead of_ the application's
(`vendor/rails/v8.1.4.1/actionpack/lib/abstract_controller/railties/routes_helpers.rb:14-18`), so a
controller or mailer inside an isolated engine has no host route helper except through `main_app`.

`emitRoutesAugmentation` in `packages/trails-tsc/lib/build-views.ts` declares the application's
helpers on `ActionController.Base` / `API` and on `ActionMailer.Base`, which engine classes
extend. So `this.hostOnlyPath()` in an engine controller type-checks and raises `NoMethodError` at
run time. Engine views already drop the host's helpers (`engineOfView`). trails#11740 scoped the
other direction (an engine's helpers on host classes).

## Acceptance criteria

- A host-only route helper called in an isolated engine's controller or mailer fails to type-check.
- `this.mainApp.hostOnlyPath()` in that class, and `this.hostOnlyPath()` in a host class, pass.
