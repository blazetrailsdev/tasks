---
title: "devise-controller-helpers-are-not-actions"
status: draft
updated: 2026-12-31
rfc: "0309-devise"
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

`packages/devise/lib/app/controllers/devise-controller.ts:98-110` marks `resource`, `resourceName`, `resourceClass`, `setFlashMessage` and the rest `protected` in TypeScript only. That is erased at runtime, so `actionMethods()` lists all of them on `Devise::OmniauthCallbacksController` and every subclass. In Ruby they are `protected` (`devise-5.0.4/app/controllers/devise_controller.rb`), so `action_methods` leaves them out and no route can dispatch to them.

Found in trailmap by `test/controllers/action-methods.test.ts`, whose rule is that a controller's `actionMethods` are all routed. trailmap skips what a gem's controller hands its subclass until this is fixed (`rails/DEVIATIONS.md`, "Devise's controller helpers are actions").

## Acceptance criteria

- `DeviseController.actionMethods()` and those of the Devise controllers list exactly the methods Ruby's `action_methods` lists, with a test that names them.
- trailmap's skip in `test/controllers/action-methods.test.ts` covers only `failure`, or is gone, after its next bump.
