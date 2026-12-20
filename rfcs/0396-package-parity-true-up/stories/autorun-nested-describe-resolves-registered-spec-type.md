---
title: "autorun: a nested describe resolves its registered spec type (LazyRouteSetTest)"
status: done
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11575
claim: "2026-12-19T23:55:45Z"
assignee: "autorun-nested-describe-resolves-registered-spec-type"
blocked-by: null
closed-reason: null
---

## Context

`vendor/rails/v8.1.4.1/railties/test/engine/lazy_route_set_test.rb` holds every test in one class, `Rails::Engine::LazyRouteSetTest` (`:6-8`). `packages/trailties/test/engine/lazy-route-set.test.ts` splits them into two top-level blocks: `describe("Engine") > describe("LazyRouteSetTest")` (unit tests against a stubbed `Trails.application`, `:114`) and `describe("Engine::LazyRouteSetTest")` (isolation-app tests, `:261`), which `registerSpecType(/^Engine::LazyRouteSetTest$/, LazyRouteSetTest)` (`:90`) binds to the Isolation-backed `LazyRouteSetTest` class. `parity:test` scores the second block's 17 tests as wrong-describe.

Nesting the second block as `describe("Engine") > describe("LazyRouteSetTest")` (trails#11583, then reverted) makes `describe()` in `packages/activesupport/lib/testing/autorun.ts:96-116` build it from `specType("Engine")`, the default class with `ExecutorTestHelper`, so the per-test `Trails.application!.executor.runBang()` (`autorun.ts:211-212`) throws on a null application: 12 of the 17 fail. Seating `LazyRouteSetTest` on `TopLevel` so `safeConstantize` picks it for both blocks puts the unit block under Isolation too, and the file then runs for more than 10 minutes.

## Acceptance criteria

- [ ] A nested `describe("Engine") > describe("LazyRouteSetTest")` resolves to the spec class its tests need: `registerSpecType` matches the joined `Engine::LazyRouteSetTest` name for a nested suite as it does for a top-level one, or the file's two blocks converge onto one class, as Rails' single class has.
- [ ] `lazy-route-set.test.ts` has every test under `Engine > LazyRouteSetTest`, and `pnpm parity:test --package trailties --missing` shows Desc 0 for `engine/lazy_route_set_test.rb`. That closes `trailties-fix-wrong-describe-tests`.
- [ ] `pnpm vitest run packages/trailties/test/engine/lazy-route-set.test.ts` passes and finishes in about the same time as on `main`.
