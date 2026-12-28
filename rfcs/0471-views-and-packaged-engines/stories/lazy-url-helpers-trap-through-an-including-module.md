---
title: "trailties: lazy url helpers reload routes for a class that includes them through another module"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: ["trailties", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:27Z"
assignee: "lazy-url-helpers-trap-through-an-including-module"
blocked-by: null
closed-reason: null
---

## Context

`LazyRouteSet#generateUrlHelpers` (`packages/trailties/lib/engine/lazy-route-set.ts`) splices its
miss trap above a class from the generated module's `included` hook. A class that gets the helpers
through another module (`include(Helper, urlHelpers)`, then `include(View, Helper)`) receives
`respondToMissing` but no trap: `include()` (`packages/ruby-compat/lib/include.ts`) does not call a
module's string-keyed `included` for a module base, and nothing fires for the final class. Probed on
trails#11390: `view.userPath` is `undefined` and `reloadRoutesUnlessLoaded` is never called. Rails
resolves it through ancestors (`vendor/rails/v8.1.4.1/railties/lib/rails/engine/lazy_route_set.rb`
`method_missing_module`). No app in this repo does this today; an application's helper module can.

## Acceptance criteria

- A class that includes a module that includes `routes.urlHelpers()` reloads the routes on its first
  `*Path` / `*Url` miss and answers the helper, with a test.
- The sentence naming this story in `packages/trailties/CLAUDE.md` is removed.
