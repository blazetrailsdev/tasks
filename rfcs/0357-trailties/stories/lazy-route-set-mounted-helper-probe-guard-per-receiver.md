---
title: "LazyRouteSet mounted-helper trap: trace the respondToMissing recursion and key its guard per receiver"
status: draft
updated: 2026-12-16
rfc: "0357-trailties"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/lib/engine/lazy-route-set.ts`'s `missedMountedHelper` trap (trails#11501) guards its `receiver.respondToMissing(name)` probe with a module-wide `probing` `Set<string>`. Without it, `packages/trailties/test/application/test.test.ts` "integration test" (a generated app's `IntegrationTest`, `get "/posts"`) raised "Maximum call stack size exceeded". Rails' `LazyRouteSet::MountedHelpers#method_missing` / `respond_to_missing?` (`vendor/rails/v8.1.4.1/railties/lib/rails/engine/lazy_route_set.rb:46-66`) has no such guard: the recursion comes from the JS trap spelling, where a nested property read re-enters the trap, and `IntegrationTest`'s own Proxy (`actionpack/lib/action-dispatch/testing/integration.ts`) forwarding through `Integration::Runner#respond_to_missing?` to the session.

The guard is keyed only by name, so a probe of `x` on one receiver also silences a nested read of `x` on any other receiver.

## Acceptance criteria

- Trace the recursion (which receivers and names) and remove its cause, or key the guard per receiver (`WeakMap<object, Set<string>>`) if the cycle stays on one receiver.
- Add a test in `packages/trailties/test/engine/lazy-route-set.trails.test.ts` that overflows the stack without the guard and passes with the fix.
- `packages/trailties/test/application/test.test.ts` "integration test" and `packages/controller-testing/test/**/template-assertions.test.ts` stay green.
