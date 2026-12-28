---
title: "lazy-route-set-helpers-unreachable-from-copied-view-modules"
status: closed
updated: 2026-12-28
rfc: "0357-trailties"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Already fixed on trails main (checked at dfe898c189, 2026-12-27): classes that include the route helpers get the lazy-load trap (trails#11390). The case of including through another module is lazy-url-helpers-trap-through-an-including-module (RFC 0471)."
---

## Context

Rails 8 loads routes lazily when `eager_load` is off (development, and test
outside CI): `Rails::Engine::LazyRouteSet`
(`vendor/rails/v8.0.5.2/railties/lib/rails/engine/lazy_route_set.rb`) prepends a
`method_missing` module onto the url/path helper modules, so the first call to
any route helper from a view loads `config/routes.rb` and retries.

trails ports that module as a Proxy on the helper module's chain
(`packages/trailties/lib/engine/lazy-route-set.ts:125-145`). A view class that
includes the url helpers copies their members (`include()`), so the Proxy is
not on the view's prototype chain. Before routes are loaded, a template calling
a route helper reads `undefined`: `ApplicationController.render(partial:
"users/mention")` in Campfire's `examples/campfire/test/test-helper.ts`
(`mentionAttachmentFor`) raises `ActionView::Template::Error: this.userPath is
not a function` from `app/helpers/users/avatars-helper.ts:24`, unless something
earlier in the process loaded routes or `CI` is set (`config.eager_load`).

## Acceptance criteria

- A route helper called from a template before routes are loaded triggers
  `reload_routes_unless_loaded` and answers the path, as Rails' `method_missing`
  arm does, with `eager_load` off.
- Campfire's `test/models/message.test.ts` "mentionees" passes without `CI` set.
