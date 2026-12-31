---
title: "devise-group-helpers-untyped"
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

`deviseGroup("blogger", { contains: ["user", "admin"] })`
(`vendor/devise/v5.0.4/lib/devise/controllers/helpers.rb:40-83`) defines
`authenticateBloggerBang`, `isBloggerSignedIn`, `currentBlogger` and
`currentBloggers` on the controller, and the last three in its views. The
port is `ClassMethods.deviseGroup` in `packages/devise/lib/controllers/helpers.ts`.
Neither `deviseGroup` nor the methods it defines are typed. The per-mapping
helpers are, from `deviseMappings()` in `packages/trails-tsc/lib/build-views.ts`.

A group is declared in a controller's static block and not in the routes, so
its types belong to that controller and its subclasses. `classMacros` in the
same file already reads `helperMethod`, `layout` and `addFlashTypes` calls.

## Acceptance criteria

- `this.deviseGroup(...)` type-checks on `ActionController::Base`.
- `bin/trails build` types the four helpers on the declaring controller and
  the three view helpers in its views, `currentBlogger()` as the union of the
  contained mappings' models or null.
- A test fails without the change.
