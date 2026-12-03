---
title: "memoize-displaced-seat-ambiguity-in-rb-call-super"
status: in-progress
updated: 2026-12-03
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11046
claim: "2026-12-03T13:26:45Z"
assignee: "memoize-displaced-seat-ambiguity-in-rb-call-super"
blocked-by: null
closed-reason: null
---

## Context

trails#11024 gave a displaced module method its own super slot. `rbCallSuper` (`packages/ruby-compat/lib/include.ts`) decides, on every call that lands in a displaced module method, whether the receiver holds a second seat for it: it reads `superSlots` for a copied seat and walks the receiver's whole prototype chain counting own `displacedSlot` properties (the `ambiguous` loop). It also searches the async-context frame chain (`displacedFrames().getStore()`) on every `rbCallSuper` from a method that has a displaced slot.

The answer to "two seats?" depends only on the receiver's prototype and the method, not on the call. The rest of the method cache is keyed on `methodCacheSerial` (`packages/ruby-compat/lib/method-cache.ts`), which every `include` bumps through `rbClearMethodCache`.

Raised as a non-blocking finding in the review of trails#11024.

## Acceptance criteria

- [ ] The two-seat answer is memoized per (prototype, method) and invalidated by `methodCacheSerial`, so a displaced call makes no prototype-chain walk after the first.
- [ ] The frame search is skipped when the memo says the receiver holds one seat.
- [ ] A bench of `rbCallSuper` through one displaced seat shows the gain, and the declaration carries `@perf <measurement>`.
- [ ] `packages/ruby-compat/test/include.test.ts` passes unchanged.
