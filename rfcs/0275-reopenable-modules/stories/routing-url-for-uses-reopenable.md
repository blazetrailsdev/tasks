---
title: "actionview: RoutingUrlFor uses reopenable"
status: in-progress
updated: 2026-12-04
rfc: "0275-reopenable-modules"
cluster: convergence
packages: ["actionview"]
deps: [ruby-compat-define-method-writes-through-to-includers]
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11109
claim: "2026-12-04T18:24:17Z"
assignee: "ruby-compat-reopenable-module-mark"
blocked-by: null
---

## Context

`RoutingUrlFor` keeps a module-level `_includers` set, a `static [included]`
hook and a `static include` override that writes later includes through
(`packages/actionview/lib/routing-url-for.ts:34-80`). The override exists
because the routes' `url_helpers` are included into `RoutingUrlFor` after
`ActionView::Base` has included it, which Ruby ≥ 3.0 propagates to existing
includers (RFC § Design 3b).

## Acceptance criteria

- [ ] `RoutingUrlFor` carries the reopenable mark; `_includers`, the `[included]` hook and the `static include` override are deleted: a later include into `RoutingUrlFor` reaches existing includers through RFC § Design 3b.
- [ ] Routing URL-for tests pass unchanged.

## Verification

From the trails repo:

```sh
pnpm vitest run packages/actionview/test/routing-url-for.trails.test.ts packages/actionview/test/activerecord/polymorphic-routes.test.ts
grep -nE "_includers" packages/actionview/lib/routing-url-for.ts  # 0 hits
```
