---
title: "overlapping-renders-of-one-view-restore-its-state-out-of-order"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:27Z"
assignee: "overlapping-renders-of-one-view-restore-its-state-out-of-order"
blocked-by: null
closed-reason: null
---

## Context

`ActionView::Base#_run` (`packages/actionview/lib/base.ts:294-308`) saves `this.outputBuffer`, `virtualPath` and `currentTemplate`, sets its own, and restores them when the compiled template's promise settles. Rails (`actionview/lib/action_view/base.rb`, `_run`) does the same in one synchronous call, so renders on one view always nest. Here two renders of one view can overlap across an `await`, and they restore out of order.

Measured on trails#11870 (kaminari):

- `await Promise.all([view.render({ inline }), view.render({ inline })])` leaves `view.outputBuffer` on a render's buffer, not the original.
- `await Promise.all([view.paginate(users), view.paginate(users)])` on one view returns wrong markup for both, because kaminari's `_paginator` partial writes through `context.outputBuffer` inside an async block, as `Kaminari::Helpers::Paginator#render` (`vendor/kaminari/v1.3.3/kaminari-core/lib/kaminari/helpers/paginator.rb`) needs.

`OutputBuffer#capture` already solves the same problem for a buffer with `IsolatedExecutionState.fork` (docs/porting/promises.md § "A thread-local block stack forks per async block").

## Acceptance criteria

- Two overlapping renders of one view return the same output as two sequential ones, and leave `outputBuffer`, `virtualPath` and `currentTemplate` as they were.
- `packages/kaminari/lib/helpers/paginator.ts` `render` holds for two overlapping `paginate` calls on one view, with a test.
