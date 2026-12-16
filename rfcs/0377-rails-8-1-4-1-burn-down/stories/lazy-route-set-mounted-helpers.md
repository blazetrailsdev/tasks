---
title: "lazy-route-set-mounted-helpers"
status: in-progress
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11501
claim: "2026-12-16T18:25:15Z"
assignee: "lazy-route-set-mounted-helpers"
blocked-by: null
closed-reason: null
---

## Context

Rails 8.1 adds `Rails::Engine::LazyRouteSet::MountedHelpers`, `#mounted_helpers` and
`#define_mounted_helper` (`vendor/rails/v8.1.4.1/railties/lib/rails/engine/lazy_route_set.rb:41-72`,
`:121-133`): a Concern that includes `ActionDispatch::Routing::RouteSet::MountedHelpers`, and
whose `method_missing` / `respond_to_missing?` reload the routes for a non-`_path`/`_url`
name (a mounted engine helper such as `main_app`) before retrying. `define_mounted_helper`
copies each helper the shared module gains onto the lazy module.

trails' `packages/trailties/lib/engine/lazy-route-set.ts` has none of the three. The shared
module is `MountedHelpers` in `packages/actionpack/lib/action-dispatch/routing/route-set.ts:333`
(`defineMountedHelper` at `:1116`), which keeps its own includer list (root CLAUDE.md,
"A reopenable module"), so the lazy copy must be decided against that shape.

The 8.1 `lazy_route_set_test.rb` tests that cover it are unported:
"mounted helpers lazily load routes", "mounted helpers lazily load routes when checking
respond_to?", "unrelated missing methods on mounted helpers still raise NoMethodError",
"url helpers still lazily load routes when mounted helpers are included in the same class",
"url helpers still lazily load routes on respond_to? when mounted helpers are included in the
same class", "mounted helpers module of the lazy route set exposes helpers defined by mount",
"plain route sets keep the shared mounted helpers module without lazy hooks",
"integration tests can call a mounted helper before any request",
"including url_helpers into Object does not load routes on unrelated methods".

## Acceptance criteria

- [ ] `LazyRouteSet::MountedHelpers`, `mountedHelpers()` and `defineMountedHelper` ported at
      their Rails names, mirroring `lazy_route_set.rb:41-72,121-133`.
- [ ] The lazy_route_set_test.rb tests above ported in `packages/trailties/test/engine/lazy-route-set.test.ts`.
- [ ] `pnpm parity:changed` green for trailties.
