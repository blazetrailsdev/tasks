---
title: "actionpack: NamedRouteCollection and MountedHelpers use reopenable"
status: closed
updated: 2026-12-04
rfc: "0275-reopenable-modules"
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
closed-reason: "FALSIFIED: the generic record cannot express the route set's addition path: the url_helpers module's own singleton is an extend() target, not an include, and each includer carries a wrap (inheritedDescriptor) and per-includer installed maps that clear!'s _removeFromIncluders reads, so moving additions off _includers would leave removal's maps stale; MountedHelpers' write-through also declares ivars per includer (rbDeclareIvar), which define_method does not."
---

## Context

`NamedRouteCollection#_includers`, `_appendIncluder` and the write-through in
`add_url_helper` / `clear!` (`packages/actionpack/lib/action-dispatch/routing/route-set.ts:575,720-800,1060-1100`),
plus `isIncludedMember` (`abstract-controller/trailties/routes-helpers.ts:123-163`)
and `MountedHelpers` (`route-set.ts:338`). The includers arrive through the
`url_helpers` `included` hook, its singleton and its proxy class (RFC open
question 2). `clear!` deletes helpers from includers and restores a lower
module's copy (`_removeFromIncluders`, `route-set.ts:589-810`), and
`_appendIncluder(proto, supportsPath)` records url-only and path-and-url
includers separately; both are out of scope here (RFC § Non-goals).

## Acceptance criteria

- [ ] The path / url helper modules and `MountedHelpers` carry the reopenable mark; `add_url_helper` and `define_mounted_helper` define through `rbModDefineMethod`.
- [ ] The addition write-through no longer walks `_includers`. `clear!`'s removal (`_removeFromIncluders`) and the per-includer `supportsPath` flag stay at the route set, as the remainder in RFC § Non-goals; no removal arm is added to ruby-compat.
- [ ] Routing and RoutesHelpers tests pass unchanged.

## Definition of done

If a recorded path cannot be expressed by the generic record, close `FALSIFIED:` naming that path; do not widen the mechanism for it. Converging `clear!` removal does not belong to this story.

## Verification

From the trails repo:

```sh
pnpm vitest run packages/actionpack/test/action-dispatch packages/actionpack/test/abstract-controller
grep -nE "add_url_helper|addUrlHelper|defineMountedHelper" -A20 packages/actionpack/lib/action-dispatch/routing/route-set.ts | grep -c _includers  # 0
```
