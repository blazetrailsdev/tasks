---
title: "rbObjClone's plain-data path stops allocating a descriptor and a closure per key"
status: ready
updated: 2026-12-03
rfc: "0271-request-path-performance-second-profile"
cluster: framework
packages: [ruby-compat]
deps:
  - plain-data-clone-writability-ruling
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
- [ ] An object with an accessor, a symbol key, a non-enumerable property,
      or an `extend()` registry still takes the descriptor path, and
      `packages/ruby-compat/test` covers each.
- [ ] A non-writable or non-configurable own data field is copied as a plain
      writable one. The operator ruled this on 2026-12-03
      (`plain-data-clone-writability-ruling`), which supersedes the earlier
      criterion that sent such a field down the descriptor path.
- [ ] A prototype setter for a copied key is still not invoked by the copy.
- [ ] The PR pastes a microbenchmark of `rbObjClone` on a forty-field instance,
      before and after, with bytes allocated per call.

## Notes

The prototype setter lookup is not remembered per prototype. ActiveModel
defines and undefines attribute methods on a prototype at run time
(`packages/activemodel/lib/attribute-methods.ts:264`, `:329`), and records are
cloned through `rbObjClone` (`packages/activerecord/lib/core.ts:798`). A memo
would go stale and invoke a setter added after the first clone.

`Object.keys(obj).length === Reflect.ownKeys(obj).length` rules out symbol and
non-enumerable keys without a descriptor. The setter lookup depends only on the
prototype and the key, so it can be remembered per prototype.
`rb-obj-dup-copies-ivars-through-property-descriptors` covers `rbObjDup` and is
not part of this story.
