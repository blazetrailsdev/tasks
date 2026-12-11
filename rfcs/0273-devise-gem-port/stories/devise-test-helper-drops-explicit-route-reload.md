---
title: "devise tests: routes load as Rails loads them, without an explicit reload in test-helper"
status: in-progress
updated: 2026-12-11
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11348
claim: "2026-12-11T13:11:35Z"
assignee: "devise-failure-app-recall-tests"
blocked-by: null
closed-reason: null
---

## Context

`packages/devise/test/test-helper.ts` calls
`Trails.application!.reloadRoutesUnlessLoaded()` after booting the test app
(added in trails#11292). devise's `test/test_helper.rb`
(`vendor/devise/v5.0.4/test/test_helper.rb`) has no such call: in the test
environment `Rails.application.routes` is a `LazyRouteSet`, which loads the
routes the first time anything reads them
(`vendor/rails/v8.0.5.2/railties/lib/rails/engine/lazy_route_set.rb`).
trails' tests read `Trails.application.routes().namedRoutes` and
`Devise.mappings` directly, and a single vitest file has no earlier file that
loaded the routes, so `Devise.mappings` is empty without the explicit call.
`Devise.mappings` itself reloads routes in Ruby
(`vendor/devise/v5.0.4/lib/devise.rb`, `mappings` →
`Rails.application.try(:reload_routes_unless_loaded)`), so the read that needs
the call may be one the port does not route through it.

## Acceptance criteria

- Find which read needs the routes loaded and make it load them as Rails does
  (the lazy route set's own miss path, or `Devise.mappings`' reload), then
  delete the `reloadRoutesUnlessLoaded()` line from `test-helper.ts`.
- Every `packages/devise/test/**` file passes when run alone.
