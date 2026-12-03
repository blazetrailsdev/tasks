---
title: "plain-data-clone-writability-ruling"
status: closed
updated: 2026-12-03
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Operator ruled 2026-12-03: allow — a non-writable/non-configurable own data field on an unfrozen object may clone as writable, configurable data."
---

## Context

`plain-data-clone-without-per-key-descriptors` asks `_plainDataClone`
(`packages/ruby-compat/lib/include.ts:2221`) to allocate no descriptor per key,
while still sending a non-writable or non-configurable property to the
descriptor path. JS cannot tell writability or configurability apart without
`Object.getOwnPropertyDescriptor(s)`, so both criteria cannot hold.

The parts that are achievable without a descriptor:

- symbol and non-enumerable keys: `Object.keys(obj).length === Reflect.ownKeys(obj).length`
- own accessors: `obj.__lookupGetter__(k)` / `__lookupSetter__(k)` read
  undefined for an own data property
- the per-key `define` closure: hoist it
- the prototype `__lookupSetter__`: remember it per prototype

## Acceptance criteria

- [ ] Operator ruling: is a non-writable or non-configurable own data field on
      an unfrozen instance allowed to clone as writable and configurable? Ruby
      ivars have no such attribute (`rb_obj_clone`, `vendor/ruby/v3.3.11/object.c:536`).
- [ ] With that ruling, `_plainDataClone` drops the per-key closure and the
      per-key prototype setter lookup. If the ruling allows it, it drops the
      descriptor too.
- [ ] The microbenchmark for a forty-field instance (bytes per call, before and
      after) goes in the PR.
- [ ] Tests in `packages/ruby-compat/test` cover the accessor, symbol-key,
      non-enumerable and `extend()`-registry cases taking the slow path.
