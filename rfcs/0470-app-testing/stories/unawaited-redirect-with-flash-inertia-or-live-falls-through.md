---
title: "unawaited-redirect-with-flash-inertia-or-live-falls-through"
status: draft
updated: 2026-12-30
rfc: "0470-app-testing"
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

trails#12077 made `redirectTo` synchronous up to its response write, so an action that does not await it is performed, or raises, before the call returns. Three paths still answer an un-awaited call late, and the action goes on to its implicit render:

- A redirect that sets a flash. `redirectTo` (`packages/actionpack/lib/action-controller/metal/flash.ts:26`) waits for `this.flash`, whose session loads asynchronously, before it calls `super`. Rails sets the flash and calls `super` synchronously (`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/flash.rb:50-62`).
- Every redirect in a controller that includes inertia's `Controller`. `redirectTo` (`packages/inertia/lib/controller.ts:165`) awaits `captureInertiaSessionOptions` first, even with no `inertia` option, where that method returns at once (`:302-307`).
- A redirect in an `ActionController::Live` controller. `Live`'s `buildBuffer` (`packages/actionpack/lib/action-controller/metal/live.ts:228`) awaits `Buffer#write`, so `Metal#setResponseBody` marks the response performed only after the write. Rails' write is synchronous (`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/live.rb`, `build_buffer`).

A raise on these paths (nil options, double render, illegal header, open redirect; `redirecting.rb:151,152,159,161`) is likewise a rejection, not a raise in the action.

Do not set the flash after `super`: `commitFlash` could then run before the session has loaded, and the notice would be lost with no error.

## Acceptance criteria

- An inertia controller's `redirectTo` with no `inertia` option calls `super` before it returns, so an un-awaited call is a 302 with no render.
- An un-awaited `redirectTo(url, { notice })` is a 302 with no render and keeps the notice, or lint reports the un-awaited call in an application's controller.
- The same holds for an un-awaited `redirectTo` in a `Live` controller.
- A test pins each.
