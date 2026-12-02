---
title: "rbFSend reaches a getter through its method cache"
status: in-progress
updated: 2026-12-02
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: dispatch
packages: [ruby-compat]
deps: [ruby-compat-dispatch-bench-is-checked-in]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11002
claim: "2026-12-02T03:56:40Z"
assignee: "class-of-and-equality-take-the-cheap-arm-first"
blocked-by: null
closed-reason: null
---

## Context

`rbFSend` (`packages/ruby-compat/lib/object.ts`) tries `_methodFor(recv, mid)` before `sendInternal`. `_methodFor` caches an entry only when the descriptor's `value` is a function, and answers `null` for an accessor. So a reader send, the commonest Rails `public_send`, always runs `sendInternal`, which re-packs `[mid, ...args]`, destructures it, and calls `Object.getOwnPropertyDescriptor` at each prototype level.

Measured: `rbFSend(inst, "title")` on a getter is 397 ns; `rbFSend(inst, "foo", i)` on a method is 52–68 ns. Figures are best of 5 runs of 2–3M iterations against the built `packages/ruby-compat/dist`, Node 26.13, trails `b93373ccb0`, outside vitest; `scripts/bench/ruby-compat-dispatch.mts` reproduces them.

MRI: `rb_f_send`, `vendor/ruby/v3.3.11/vm_eval.c:1330`.

## Acceptance criteria

- [ ] A zero-argument send to a name whose nearest entry is an accessor is served from a per-prototype cache keyed on `methodCacheSerial`, as methods are.
- [ ] An own property on the receiver, an undef'd half and an absent half still take the paths `object.trails.test.ts` pins today.
- [ ] `sendInternal` no longer re-packs its arguments for the prototype-chain arm.
- [ ] The getter send measures under 80 ns with `scripts/bench/ruby-compat-dispatch.mts`; the figure is in the PR body.

## Notes

`rb-f-send-cost-on-arel-visit-hot-path` (`0154-ruby-compat-surfaced-deviations`) asked for the method fast path, which has landed. Close it against this story's PR.
