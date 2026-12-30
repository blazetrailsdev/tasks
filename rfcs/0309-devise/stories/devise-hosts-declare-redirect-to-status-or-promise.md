---
title: "devise's host interfaces still type redirectTo and setBody as always a promise"
status: draft
updated: 2026-12-30
rfc: "0309-devise"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Since trails#12077, `redirectTo` answers `number | Promise<number>` (`packages/actionpack/lib/action-controller/base.ts:362`), and `Response#setBody` and `Metal#setResponseBody` answer `void | Promise<void>` (`packages/actionpack/lib/action-dispatch/http/response.ts:497`, `packages/actionpack/lib/action-controller/metal.ts:322`). They return a plain value when nothing is async, as Rails does (`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/redirecting.rb:150-164`, `metal.rb:234-242`, `actionpack/lib/action_dispatch/http/response.rb:385-398`).

devise's host interfaces still declare the old promise types:

- `packages/devise/lib/failure-app.ts:54`: `redirectTo(...): Promise<unknown>`
- `packages/devise/lib/controllers/helpers.ts:68`: `redirectTo(...): Promise<unknown>`
- `packages/devise/lib/test/controller-helpers.ts:22,28`: `setBody` / `setResponseBody` as `Promise<void>`

Every current caller awaits or returns the result, so nothing breaks today, but a later `.then` on one would compile and throw.

## Acceptance criteria

- The two `redirectTo` declarations use actionpack's return type, `number | Promise<number>`.
- The `setBody` and `setResponseBody` declarations use `void | Promise<void>`.
- `pnpm typecheck` passes with no new cast.
