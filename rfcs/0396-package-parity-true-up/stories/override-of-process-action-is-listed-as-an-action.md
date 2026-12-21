---
title: "override-of-process-action-is-listed-as-an-action"
status: in-progress
updated: 2026-12-21
rfc: "0396-package-parity-true-up"
cluster: null
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11650
claim: "2026-12-21T01:29:06Z"
assignee: "autorun-gives-vitest-no-controller-test-case"
blocked-by: null
closed-reason: null
---

# An app override of processAction becomes an action method

## Context

`packages/actionpack/lib/abstract-controller/base.ts:192` `actionMethods()` removes
`internalMethods()`, then re-adds `ownPublicMethodNames(this.prototype)`, as Rails'
`public_instance_methods(true) - internal_methods + public_instance_methods(false)`
does. Rails never re-adds `process_action` there, because it is `private` in
`AbstractController::Base` (and so in any override). trails has no private, so an
application controller that overrides `processAction` (to wrap Rescue, as
trailmap#265's Rails twin does in `ActionLog#process_action`) gets
`processAction` listed in `actionMethods()`, which makes it routable as an action
and fails trailmap's `test/controllers/action-methods.test.ts`.

trailmap#265 fell back to an `around_action` on the trails side; rails/DEVIATIONS.md
"The action log wraps callbacks, not process_action" records it.

## Acceptance criteria

- A subclass that overrides `processAction` (or any other `Base._internalMethods`
  name) does not list it in `actionMethods()`; a test in actionpack shows it.
- `_internalMethods` names are excluded after the `ownPublicMethodNames` re-add, and
  an ordinary own public action is still listed.
