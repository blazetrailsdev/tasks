---
title: "LazyRouteSet mounted-helper trap dispatches _<name> proxies before the first load"
status: draft
updated: 2026-12-16
rfc: "0357-trailties"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`LazyRouteSet::MountedHelpers` (`vendor/rails/v8.1.4.1/railties/lib/rails/engine/lazy_route_set.rb:46-56`) reloads routes in `method_missing` / `respond_to_missing?` and dispatches any name `ActionDispatch::Routing::RouteSet::MountedHelpers` defines, including the `_<name>` proxy method `define_mounted_helper` writes (`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/routing/route_set.rb:515-519`).

The trails port (`packages/trailties/lib/engine/lazy-route-set.ts`, `missedMountedHelper` trap, trails#11501) skips every `_`-prefixed name so that ivar-mirror reads such as `_lookupContext` on a controller do not go through `respondToMissing`. Calling `respondToMissing` for `_lookupContext` broke `controller-testing`'s template-assertions tests (500 on render). So `_blog`, read before the first route load, answers `undefined` where Rails reloads and dispatches it.

## Acceptance criteria

- Find out why consulting `respondToMissing` for an ivar-mirror read (`_lookupContext`) breaks rendering, and fix that cause.
- Narrow or remove the `name.startsWith("_")` guard so `_<mounted helper>` read before the first load reloads routes and dispatches, as lazy_route_set.rb:46-56 does.
- A test in `packages/trailties/test/engine/lazy-route-set.test.ts` (trails-only file if Rails has none) reads `_<name>` before the first load; `packages/controller-testing/test/**/template-assertions.test.ts` stays green.
