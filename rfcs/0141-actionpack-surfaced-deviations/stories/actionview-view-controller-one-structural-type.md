---
title: "actionview-view-controller-one-structural-type"
status: draft
updated: 2026-12-04
rfc: "0141-actionpack-surfaced-deviations"
cluster: null
packages: ["actionview"]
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

The view's controller has three structural declarations of `performCaching?` in actionview:

- `packages/actionview/lib/helpers/controller-helper.ts` `ControllerLike` (now also `instrumentFragmentCache?`, exported for jbuilder's `ViewContext.controller`, trails#11117)
- `packages/actionview/lib/helpers/cache-helper.ts:23`
- `packages/actionview/lib/renderer/partial-renderer/collection-caching.ts:12` (`{ performCaching?: boolean }`)

Rails has one controller object behind `ActionView::Helpers::ControllerHelper#controller` (`vendor/rails/v8.0.5.2/actionview/lib/action_view/helpers/controller_helper.rb`); `CacheHelper` and `CollectionCaching` read `controller.perform_caching` off the same object.

## Acceptance criteria

- One structural type for the view's controller, `ControllerLike`, used by `cache-helper.ts` and `collection-caching.ts` in place of their own shapes.
- No duplicate `performCaching?` declarations for the view's controller remain in actionview.
- `pnpm typecheck` and jbuilder's `jbuilder-handler.trails.test.ts` stay green.
