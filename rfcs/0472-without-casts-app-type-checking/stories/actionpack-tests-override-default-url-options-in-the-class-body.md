---
title: "actionpack-tests-override-default-url-options-in-the-class-body"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12023
claim: "2026-12-29T15:05:05Z"
assignee: "abstract-class-receiver-for-class-macros-callbacks-and-reflection"
blocked-by: null
closed-reason: null
---

## Context

A controller class body can now override `defaultUrlOptions`
(`packages/actionpack/lib/action-controller/base.ts`, `interface Base`), as Rails'
`def default_url_options`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/routing/url_for.rb:100,116`).
Four actionpack test files still define it with `Object.defineProperty` on the
prototype, a workaround for the old member type:

- `packages/actionpack/test/action-controller/controller/base.test.ts:92,103`
  (Rails `actionpack/test/controller/base_test.rb`, `DefaultUrlOptionsController`,
  `OptionalDefaultUrlOptionsController`)
- `packages/actionpack/test/action-controller/controller/integration.test.ts:1153`
  (`BarController` in `integration_test.rb`)
- `packages/actionpack/test/action-controller/controller/test-case.test.ts:221`
  (`DefaultUrlOptionsCachingController` in `test_case_test.rb`, which calls `super`)
- `packages/actionpack/test/action-controller/controller/default-url-options-with-before-action.test.ts:17`

They were left out of the PR that fixed the type because of its line limit.

## Acceptance criteria

- Each class above overrides `defaultUrlOptions` with
  `override get defaultUrlOptions()` in its class body, and the caching controller
  reads `super.defaultUrlOptions`.
- No `Object.defineProperty(..., "defaultUrlOptions", ...)` on a controller class
  is left in `packages/actionpack/test/action-controller/`.
