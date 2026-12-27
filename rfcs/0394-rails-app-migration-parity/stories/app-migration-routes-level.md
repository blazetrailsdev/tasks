---
title: "Routes level: rails routes against the trails route set"
status: in-progress
updated: 2026-12-27
rfc: "0394-rails-app-migration-parity"
cluster: app-levels
packages: [parity, app-parity]
deps: [app-migration-level-taxonomy-and-report]
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11924
claim: "2026-12-27T03:59:43Z"
assignee: "app-migration-gems-level"
blocked-by: null
closed-reason: null
---

## Context

The trails route set is `packages/actionpack/lib/action-dispatch/routing/route-set.ts`;
writebook's routes are `examples/electron-writebook/config/routes.ts`. Nothing
compares them with the Rails app's `config/routes.rb`.

## Acceptance criteria

- [ ] The Rails side is the `(verb, path, controller#action, name)` table
      `rails routes` prints, derived statically from `config/routes.rb` (`root`, `get` / `post` / `patch` / `put` / `delete` /
      `match`, `mount`, `resources`,
      `resource`, `namespace`, `scope`, `member`, `collection`, `concern`,
      `direct`, `resolve`), with no app boot.
- [ ] The trails side is the same table read by loading the port's
      `config/routes.ts` into a `RouteSet` (the port is TS, so importing it is
      safe; only the Rails app is never booted).
- [ ] A route missing on either side, or one whose controller#action differs,
      is an item; route name differences are reported separately.
- [ ] A `routes.rb` construct the static reader cannot expand is reported as
      unresolved, not silently dropped.
- [ ] Verified on writebook, whose `routes.rb` uses `root`, verb routes and
      nested `resources`.
- [ ] A `mount`ed engine is one item (its path), not expanded.
- [ ] Config: `levels.routes.exclude` takes `{ route, reason }` entries (a
      health check, a mounted engine the port replaces); they are exclusions
      under the RFC's rules, counted and scored `strict`.
