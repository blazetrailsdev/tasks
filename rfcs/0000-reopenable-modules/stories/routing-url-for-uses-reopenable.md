---
title: "actionview: RoutingUrlFor uses reopenable"
status: draft
updated: 2026-12-04
rfc: "0000-reopenable-modules"
cluster: convergence
packages: ["actionview"]
deps: [ruby-compat-define-method-writes-through-to-includers]
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`RoutingUrlFor` keeps a module-level `_includers` set, a `static [included]`
hook and a `static include` override that writes later includes through
(`packages/actionview/lib/routing-url-for.ts:34-75`).

## Acceptance criteria

- [ ] `RoutingUrlFor` carries the reopenable mark; `_includers`, the hook and the write-through in `static include` are deleted or reduced to Ruby's body.
- [ ] Routing URL-for tests pass unchanged.

## Verification

From the trails repo:

```sh
pnpm vitest run packages/actionview/test/routing-url-for.trails.test.ts packages/actionview/test/activerecord/polymorphic-routes.test.ts
grep -nE "_includers" packages/actionview/lib/routing-url-for.ts  # 0 hits
```
