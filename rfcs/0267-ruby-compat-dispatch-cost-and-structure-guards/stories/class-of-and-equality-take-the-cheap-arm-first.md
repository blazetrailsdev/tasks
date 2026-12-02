---
title: "rbObjClass, rbObjIsKindOf, rbEqual and isNil test the cheap arm first"
status: in-progress
updated: 2026-12-02
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: dispatch
packages: [ruby-compat]
deps: [ruby-compat-dispatch-bench-is-checked-in]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11002
claim: "2026-12-02T03:56:40Z"
assignee: "class-of-and-equality-take-the-cheap-arm-first"
blocked-by: null
closed-reason: null
---

## Context

Four helpers run their rare arms before their common one. Figures are best of 5 runs of 2–3M iterations against the built `packages/ruby-compat/dist`, Node 26.13, trails `b93373ccb0`, outside vitest; `scripts/bench/ruby-compat-dispatch.mts` reproduces them.

- `rbObjClass` (`packages/ruby-compat/lib/object.ts:62`) calls `temporalTag` twice and `isPlainHash`, a prototype walk reading `constructor` descriptors, before it reads `obj.constructor`. A class instance costs 129 ns.
- `rbObjIsKindOf` (`packages/ruby-compat/lib/include.ts:1148`) runs `singletonSearchAncestor` and `rbObjClass` before any `instanceof`. 269 ns against 7 ns for `instanceof`. 116 call sites outside the package.
- `equalOrEql` (`packages/ruby-compat/lib/rb-equal.ts`) tests `instanceof Set`, `instanceof String` twice and `Uint8Array` before the primitive arms. Two unequal strings cost 35 ns against 11 ns for `===`; two unequal plain objects 96 ns.
- `isNil` (`object.ts:2007`) calls `rbObjRespondTo(obj, "isNil")` for every non-null receiver: 208 ns.

## Acceptance criteria

- [ ] Each of the four answers the same value for every case its `.trails.test.ts` pins; no test is changed.
- [ ] `rbObjClass` answers a class instance from its `constructor` before the Temporal and plain-hash arms, where the prototype is a class prototype.
- [ ] `rbObjIsKindOf(obj, klass)` answers true from `obj instanceof klass` when `klass` is a JS class, before the singleton search.
- [ ] `equalOrEql` answers false for two unequal primitives of one type before any `instanceof`.
- [ ] Measured with `scripts/bench/ruby-compat-dispatch.mts`: `rbObjClass(inst)` under 40 ns, `rbObjIsKindOf(inst, A)` under 60 ns, `rbEqual` on two unequal plain objects under 50 ns and on two unequal strings under 20 ns. Before and after figures for all four helpers are in the PR body.

## Notes

`method-owner-lookup-cost-on-scope-attributes` (`0154-ruby-compat-surfaced-deviations`) measures the `rbObjIsKindOf` cost at one call site; check it against this story's result.
