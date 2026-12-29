---
title: "Copy a view's render state when it is dup'ed"
status: in-progress
updated: 2026-12-29
rfc: "0293-actionview"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11999
claim: "2026-12-29T05:45:56Z"
assignee: "a-dup-of-a-view-copies-its-render-state"
blocked-by: null
closed-reason: null
---

## Context

`ActionView::Base` keeps `virtualPath`, `currentTemplate`, `outputBuffer` and its other per-render fields in one object
under a private symbol, `threadRenderState` (`packages/actionview/lib/base.ts:65`, set in the constructor), so that
overlapping async renders each read their own. `rbObjDup(view)` copies the reference, so after
`const d = rbObjDup(view); d.virtualPath = "b"`, `view.virtualPath` is `"b"` as well. In Ruby they are instance variables
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/base.rb`, `initialize` and `_run`), which `dup` copies, so the two
views are independent. Nothing in `packages/*/lib` dups a view today. Introduced by trails#11999 (finding 30 of its
review).

Tried in trails#11999 and taken back: an `initializeCopy` on `Base` that replaces the state object works once the
constructor declares the symbol property `writable: true` (`rbObjClone` copies its descriptor), but Rails'
`ActionView::Base` has no `initialize_copy`, so it raises the extra-surface mark (`allowed` with a receipt, `internal`
without one). Keying the state by view instead loses the state of a view that is dup'ed during a render. The copy has
to start from `IsolatedExecutionState.get(state) ?? state`, so that a dup taken inside a render sees that render's
buffer, as Ruby's does.

## Acceptance criteria

- A `rbObjDup` or `rbObjClone` of a view starts with the original's render state, and a write to either is not seen by
  the other: `Base` copies the state object in `initializeCopy`, the hook both helpers dispatch.
- A test in `packages/actionview/test/base.trails.test.ts` covers it, and the overlapping-render tests there still pass.
