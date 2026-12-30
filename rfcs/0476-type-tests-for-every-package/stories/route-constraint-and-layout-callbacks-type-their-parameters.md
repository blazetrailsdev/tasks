---
title: "Route constraint, layout and cached callbacks type their parameters"
status: in-progress
updated: 2026-12-30
rfc: "0476-type-tests-for-every-package"
cluster: never-types
packages: ["actionpack", "actionview"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12084
claim: "2026-12-30T19:36:04Z"
assignee: "normalizes-rescue-from-and-deprecation-callbacks-infer-their-parameter"
blocked-by: null
closed-reason: null
---

## Context

A checker scan of the built declarations at trails `b4a4ce85df` found these callback parameters typed `never`. They were not compiled against a sample call, so reproduce each first:

- `packages/actionpack/lib/action-dispatch/routing/mapper.ts:64`: `CallableConstraint` has `((...args: never[]) => unknown)` and, at `:66`, `{ call(...args: never[]): unknown }`. The `matches(req: Request)` arm between them is typed. It reaches `constraints` and the `constraints:` option of `get`, `post`, `patch`, `put`, `delete`, `options`, `connect`, `match`, `root`, `resources` and `resource`. Rails calls a constraint with the request, or with the path parameters and the request, by arity: `Constraints#constraint_args` in `vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/routing/mapper.rb`.
- `packages/actionpack/lib/action-controller/base.ts:237` (`cached`) and `:242` (`layout`).
- `packages/actionpack/lib/action-controller/metal/redirecting.ts:62`: `((this: never) => RedirectToOptions)`. A `this: never` breaks a `function` that reads `this`.
- `packages/actionview/lib/layouts.ts:18`: `LayoutOption`. Rails: `vendor/rails/v8.1.4.1/actionview/lib/action_view/layouts.rb:269`.
- `packages/actionview/lib/rails-dom-testing/assertions/selector-assertions.ts:38`: `AssertDomBlock`'s `selected: never`, in `assertDom` and `assertNotDom`.

`renderable`'s `renderIn(...args: never[])` at `base.ts:230` is a shape an object satisfies, not a callback an app writes inline, and stays.

## Acceptance criteria

- An unannotated callback at each site above gets the argument types its Ruby passes. A one-parameter and a two-parameter constraint both compile.
- An annotated callback still compiles.
- The `actionpack` and `actionview` type tests hold a valid and an invalid use for each.
- A site that compiles already is named in the PR and left alone.
- Types only: no run-time change, and no `any` added.
