---
title: "extend() on an instance does not empty every dispatch cache"
status: closed
updated: 2026-12-03
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: dispatch
packages: [ruby-compat, activerecord]
deps: [ruby-compat-dispatch-bench-is-checked-in]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: "2026-12-03T14:11:45Z"
assignee: "barrel-stops-loading-net-http"
blocked-by: null
closed-reason: "FALSIFIED: a counter patched into rbClearMethodCache counted 0 calls over 1,000 requests (500 GET /posts/:id + 500 GET /feed, all 200) to examples/twelve-dollar-server after boot (4,305 during boot), trails#<this PR> branch on e52dfbc22c; extend() runs per request on no path of that app."
---

## Context

`extend` (`packages/ruby-compat/lib/include.ts:2230`) calls `rbClearMethodCache()` before anything else, whatever the receiver. `methodCacheSerial` is one global that keys `_boundEntries`, `_chainEntries`, `_methodEntries` and `_writerEntries` in `object.ts`, so one `extend` empties the respond-to and send caches of every prototype in the process.

Two callers run per relation rather than at boot: `Relation#extending` (`packages/activerecord/lib/relation/query-methods.ts:1074`) and `CollectionProxy`'s constructor when the association has extensions (`packages/activerecord/lib/associations/collection-proxy.ts:178`).

Measured: `extend(freshObject, M)` 12,970 ns. After a serial bump, `rbObjRespondTo(inst, m)` is 674 ns against 92 ns warm, and `rbFSend(inst, m)` 232 ns against 68 ns. Figures are best of 5 runs of 2–3M iterations against the built `packages/ruby-compat/dist`, Node 26.13, trails `b93373ccb0`, outside vitest; `scripts/bench/ruby-compat-dispatch.mts` reproduces them.

MRI clears the cache of the class whose table changed (`rb_clear_method_cache`, `vendor/ruby/v3.3.11/vm_method.c:295`); extending an object changes its singleton class only.

## Acceptance criteria

- [ ] First, count `rbClearMethodCache` calls after boot, by caller, over 1,000 requests to `examples/twelve-dollar-server` run locally (a counter patched in for the measurement, not committed), and record it in the PR body. If the count is zero, close this story `FALSIFIED:` with the figure.
- [ ] Extending a non-class, non-module receiver does not invalidate cache entries for other prototypes. The four caches already skip a receiver with a matching own property; state in the PR body why that is sufficient for an extended instance, or key the invalidation on the receiver.
- [ ] A test extends one object and asserts a warm `rbObjRespondTo` answer for an unrelated class is served from cache (observable through a spy on the uncached path).
- [ ] `include.test.ts` and the `CollectionProxy` / `Relation#extending` tests stay green.
