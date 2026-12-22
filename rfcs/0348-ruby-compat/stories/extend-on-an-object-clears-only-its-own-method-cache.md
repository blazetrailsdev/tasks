---
title: "extend on an object clears only the method caches it affects"
status: draft
updated: 2026-12-22
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`extend` (`packages/ruby-compat/lib/include.ts:2073`) and `trackIncludedModule` (`include.ts:324`) call `rbClearMethodCache()` whatever the receiver is. `methodCacheSerial` is one global, so extending a single object empties the respond-to, send, two-seat and slot-holder caches of every prototype in the process.

MRI: extending an object changes only its singleton class, and `rb_clear_method_cache` (`vendor/ruby/v3.3.11/vm_method.c:295`) takes the class or module whose method table changed and clears that one (a module: its including classes).

`instance-extend-does-not-clear-the-global-method-cache` (RFC 0267) was closed `FALSIFIED:` because `extend()` ran on no request path of `examples/twelve-dollar-server`. It does run per message in `examples/chat`: the `memberships` association has an extension (`app/models/room.ts:54`), so `Room#receive` -> `unreadMemberships` (`room.ts:182`) reaches `CollectionProxy`'s constructor (`packages/activerecord/lib/associations/collection-proxy.ts:181`) and `Relation#extending` (`relation/query-methods.ts:1095`). The serial moved twice per message.

Two attempts were made and dropped in trails#11703:

1. Skip the clear for a receiver that is not a function, has no own `constructor` or `FL_SINGLETON`, and is not a plain hash. About 8% faster on `Room#unreadMemberships`. Wrong in one case: with `child = Object.create(point)`, a cached miss of `rbObjRespondTo(child, "label")` stays `false` after `extend(point, Named)`.
2. Record every object on a cached prototype chain in a `WeakSet` and skip the clear only for an object not in it. Correct for that case, and the serial moved 0 times per message. Dropped because it added internal state with no measurable end-to-end gain: `bin/trails db:seed` averaged 15.6 s with and without it, on a loaded machine.

So this is a convergence toward MRI's scope of invalidation. It is not expected to make the chat seed measurably faster.

## Acceptance criteria

- [ ] Extending an object clears only what MRI would: cached answers for unrelated prototypes survive, for both `extend` and `trackIncludedModule`
- [ ] Extending a class, a module, a prototype or a singleton class still invalidates every cached answer it affects
- [ ] A test covers `Object.create(point)` with a cached miss, then `extend(point, Named)`, then a hit through the child
- [ ] A test asserts an unrelated class's cached answer survives extending an instance, and fails on the current code
- [ ] The PR body gives a benchmark for `Room#unreadMemberships` with old and new variants alternated in one process
