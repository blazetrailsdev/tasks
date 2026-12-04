---
title: "actionpack: NamedRouteCollection and MountedHelpers use reopenable"
status: draft
updated: 2026-12-04
rfc: "0000-reopenable-modules"
cluster: convergence
packages: ["actionpack"]
deps: [ruby-compat-define-method-writes-through-to-includers]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`NamedRouteCollection#_includers`, `_appendIncluder` and the write-through in
`add_url_helper` / `clear!` (`packages/actionpack/lib/action-dispatch/routing/route-set.ts:575,720-800,1060-1100`),
plus `isIncludedMember` (`abstract-controller/trailties/routes-helpers.ts:123-163`)
and `MountedHelpers` (`route-set.ts:338`). The includers arrive through the
`url_helpers` `included` hook, its singleton and its proxy class (RFC open
question 2).

## Acceptance criteria

- [ ] The path / url helper modules and `MountedHelpers` carry the reopenable mark; `add_url_helper`, `clear!` and `define_mounted_helper` define through `rbModDefineMethod`.
- [ ] `_includers` and `_appendIncluder` are deleted.
- [ ] Routing and RoutesHelpers tests pass unchanged.

## Definition of done

If a recorded path cannot be expressed by the generic record, close `FALSIFIED:` naming that path; do not widen the mechanism for it.

## Verification

From the trails repo:

```sh
pnpm vitest run packages/actionpack/test/action-dispatch packages/actionpack/test/abstract-controller
grep -rnE "_includers|_appendIncluder|isIncludedMember" packages/actionpack/lib  # 0 hits
```
