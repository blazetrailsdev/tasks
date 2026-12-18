---
title: "rbObjDup and rbObjClone answer a Rational or Complex itself"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: identity edge, no caller"
---

## Context

`rbObjDup` and `rbObjClone` (`packages/ruby-compat/lib/include.ts`) copy a `Rational` and a `Complex`, where MRI answers the receiver. `special_object_p` (`vendor/ruby/v3.3.11/object.c:380-393`) lists `T_BIGNUM`, `T_FLOAT`, `T_SYMBOL`, `T_RATIONAL` and `T_COMPLEX`, and `rb_obj_dup` (`object.c:591-600`) returns such an object unchanged. Ruby: `r = 1/2r; r.dup.equal?(r)` is `true`, and the same for `Complex(1, 2)`. Verified on 2026-12-14: `rbObjDup(r) === r` is `false` in trails.

trails#11420 added the `T_FLOAT` case (a boxed `Number`) to both functions' guards. The copies are equal in value, so this is an identity and allocation difference: since 8.1's `Type::Value#mutable?` is true by default, `QueryAttribute` deep-dups more values than before.

## Acceptance criteria

- Both guards in `include.ts` answer a `Rational` and a `Complex` unchanged, with no load-order cycle added to the module.
- `rbDefineAllocFunc(Rational, …)` in `include.ts` is deleted if nothing else reads it.
- `copy-fast-path.trails.test.ts` pins `rbObjDup(x) === x` and `rbObjClone(x) === x` for both classes.
