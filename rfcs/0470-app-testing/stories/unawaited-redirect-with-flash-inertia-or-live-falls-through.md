---
title: "unawaited-redirect-with-flash-inertia-or-live-falls-through"
status: in-progress
updated: 2026-12-31
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12111
claim: "2026-12-31T10:59:50Z"
assignee: "assertion-messages-await-an-async-inspect"
blocked-by: null
closed-reason: null
---

## Context

trails#12077 made `redirectTo` synchronous up to its response write, so an action that does not await it is performed, or raises, before the call returns. Three paths still answer an un-awaited call late, and the action goes on to its implicit render:

- A redirect that sets a flash. `redirectTo` (`packages/actionpack/lib/action-controller/metal/flash.ts:26`) waits for `this.flash`, whose session loads asynchronously, before it calls `super`. Rails sets the flash and calls `super` synchronously (`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/flash.rb:50-62`).
- An inertia redirect that stores something in the session. `redirectTo` (`packages/inertia/lib/controller.ts:166`) waits for `captureInertiaSessionOptions` when the `inertia` option sets `errors`, `clearHistory` or `preserveFragment`. Every other inertia redirect was converged in trails#12077.
- A redirect in an `ActionController::Live` controller. `Live`'s `buildBuffer` (`packages/actionpack/lib/action-controller/metal/live.ts:228`) awaits `Buffer#write`, so `Metal#setResponseBody` marks the response performed only after the write. Rails' write is synchronous (`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/live.rb`, `build_buffer`).

A raise on these paths (nil options, double render, illegal header, open redirect; `redirecting.rb:151,152,159,161`) is likewise a rejection, not a raise in the action.

Do not set the flash after `super`: `commitFlash` could then run before the session has loaded, and the notice would be lost with no error.

## Acceptance criteria

- An un-awaited `redirectTo(url, { notice })` is a 302 with no render and keeps the notice, or lint reports the un-awaited call in an application's controller.
- The same holds for an un-awaited `redirectTo` with an `inertia` option that is stored in the session, and for one in a `Live` controller.
- A test pins each.
