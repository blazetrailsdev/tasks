---
title: "rbModDefineMethod's own arm decides each accessor half by include order"
status: in-progress
updated: 2026-12-05
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11163
claim: "2026-12-05T18:03:49Z"
assignee: "class-paths-manifest-hash-local-ci-agree"
blocked-by: null
closed-reason: null
---

## Context

`rbModDefineMethod` (`packages/ruby-compat/lib/method-cache.ts`) writes a reopenable module's method through to each includer. Whether an includer's own member is a nearer module's copy is decided by `includedNearer(proto, own, mod)`, which reads the owning module off the first function half only (`value ?? get ?? set`). One accessor can hold halves from two modules (`{get: B copy, set: A fn}`) after a `name=` write-through swaps its `set` half.

Ruby resolves each method by ancestry, and `title` and `title=` are two method entries (`rb_include_module`, `vendor/ruby/v3.3.11/class.c:1179`; `rb_add_method`, `vendor/ruby/v3.3.11/vm_method.c:1146`). With include order A < C < B and `own = {get: B copy, set: A fn}`, a `title` accessor that C defines is seated below in full, so A's farther `set` still wins. Ruby gives C's `title=`.

Found in the review of trails#11136. Nothing in the repo reaches this path today.

## Acceptance criteria

- The own arm of `rbModDefineMethod` decides `get` and `set` separately: each half is replaced when its owning module is farther than `mod` and kept when it is nearer, as the default arm already does per half.
- An `include.test.ts` case covers include order A < C < B with a mixed accessor, and C's `title=` wins.
