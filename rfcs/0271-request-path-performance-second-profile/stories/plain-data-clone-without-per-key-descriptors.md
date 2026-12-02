---
title: "rbObjClone's plain-data path stops allocating a descriptor and a closure per key"
status: claimed
updated: 2026-12-02
rfc: "0271-request-path-performance-second-profile"
cluster: framework
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: "2026-12-02T19:06:53Z"
assignee: "plain-data-clone-without-per-key-descriptors"
blocked-by: null
closed-reason: null
---

## Context

`_plainDataClone` (`packages/ruby-compat/lib/include.ts:2117`) is the fast path
`rb-obj-clone-fast-path-for-plain-data-fields` added for `rb_obj_clone`
(`vendor/ruby/v3.3.11/object.c:536`). For every own key it calls
`Object.getOwnPropertyDescriptor`, which allocates a descriptor object, creates
a `define` closure, and calls `__lookupSetter__` on the prototype.

`Relation#clone` is its main caller: a relation has about forty fields and the
feed request clones one about eight times (`joins`, `select`, `limit`, `where`,
`order`, `all`).

On the 2026-12-02 profile (trails `f8fb864232`): `rbObjClone` under
`Relation#clone` is 2.85% of busy CPU (`_plainDataClone` 2.17% by self time),
and `_plainDataClone` is the largest allocation site at 29 KB per request, 9.4%
of all bytes, of which 13.6 KB is descriptor objects.

## Acceptance criteria

- [ ] The plain-data path allocates no descriptor object and no closure per
      key for an object whose own properties are all writable, enumerable,
      configurable data fields.
- [ ] An object with an accessor, a symbol key, a non-writable or
      non-enumerable property, or an `extend()` registry still takes the
      descriptor path, and `packages/ruby-compat/test` covers each.
- [ ] A prototype setter for a copied key is still not invoked by the copy.
- [ ] The PR pastes a microbenchmark of `rbObjClone` on a forty-field instance,
      before and after, with bytes allocated per call.

## Notes

`Object.keys(obj).length === Reflect.ownKeys(obj).length` rules out symbol and
non-enumerable keys without a descriptor. The setter lookup depends only on the
prototype and the key, so it can be remembered per prototype.
`rb-obj-dup-copies-ivars-through-property-descriptors` covers `rbObjDup` and is
not part of this story.
