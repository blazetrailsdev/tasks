---
title: "view-build-infers-any-from-generated-helpers"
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

`compileViews` in `packages/trails-tsc/lib/build-views.ts` type-checks the
app's controllers in a program whose roots do not include
`.trails/routes-augmentation.d.ts`, which is written after it. In that program
the generated helpers (`currentUser()`, a `deviseGroup`'s `currentBlogger()`,
route helpers) do not resolve, so a controller method that returns one of them
without a return type annotation infers as `any`.

`controllerMembers` copies that inferred type into the view's scope, for a
`helperMethod` method and for an override of a `deviseGroup` helper:

    override async currentBlogger() { return super.currentBlogger("admin"); }

The views get `Promise<any>` and lose checking with no error. The app's own
`tsc` infers the real type. Found in review of trails#12109.

## Acceptance criteria

- A view calling an unannotated `helperMethod` method that returns
  `this.currentUser()` gets the mapping's model or null, not `any`.
- A view calling an unannotated override of a `deviseGroup` helper gets the
  type the app's `tsc` infers.
- A test covers both and fails without the change.
