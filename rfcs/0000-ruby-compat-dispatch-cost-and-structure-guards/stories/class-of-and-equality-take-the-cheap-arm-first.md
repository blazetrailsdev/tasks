---
title: "rbObjClass, rbObjIsKindOf, rbEqual and isNil test the cheap arm first"
status: draft
updated: 2026-12-01
rfc: "0000-ruby-compat-dispatch-cost-and-structure-guards"
cluster: dispatch
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Four helpers run their rare arms before their common one. Figures are best of 5 runs of 2–3M iterations against the built `packages/ruby-compat/dist`, Node 26.13, trails `b93373ccb0`, outside vitest.

- `rbObjClass` (`packages/ruby-compat/lib/object.ts:62`) calls `temporalTag` twice and `isPlainHash`, a prototype walk reading `constructor` descriptors, before it reads `obj.constructor`. A class instance costs 129 ns.
- `rbObjIsKindOf` (`packages/ruby-compat/lib/include.ts:1148`) runs `singletonSearchAncestor` and `rbObjClass` before any `instanceof`. 269 ns against 7 ns for `instanceof`. 116 call sites outside the package.
- `equalOrEql` (`packages/ruby-compat/lib/rb-equal.ts`) tests `instanceof Set`, `instanceof String` twice and `Uint8Array` before the primitive arms. Two unequal strings cost 35 ns against 11 ns for `===`; two unequal plain objects 96 ns.
- `isNil` (`object.ts:2007`) calls `rbObjRespondTo(obj, "isNil")` for every non-null receiver: 208 ns.

## Acceptance criteria

- [ ] Each of the four answers the same value for every case its `.trails.test.ts` pins; no test is changed.
- [ ] `rbObjClass` answers a class instance from its `constructor` before the Temporal and plain-hash arms, where the prototype is a class prototype.
- [ ] `rbObjIsKindOf(obj, klass)` answers true from `obj instanceof klass` when `klass` is a JS class, before the singleton search.
- [ ] `equalOrEql` answers false for two unequal primitives of one type before any `instanceof`.
- [ ] Before and after figures for all four rows are in the PR body.

## Notes

`method-owner-lookup-cost-on-scope-attributes` (the ruby-compat deviations RFC) measures the `rbObjIsKindOf` cost at one call site; check it against this story's result.
