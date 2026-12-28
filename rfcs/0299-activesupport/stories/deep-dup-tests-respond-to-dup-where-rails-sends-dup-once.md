---
title: "deepDup tests respond_to?(:dup) where Object#deep_dup sends dup once"
status: draft
updated: 2026-12-07
rfc: "0299-activesupport"
cluster: null
packages: ["activesupport"]
deps:
  - rbfsend-does-not-dispatch-kernel-dup-or-clone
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

Touched on trails#8712 when a String began answering `respond_to?(:dup)`. Rails' `Object#deep_dup`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/core_ext/object/deep_dup.rb:15-17`) is
`duplicable? ? dup : self`. The fallback arm of `deepDup` (`packages/activesupport/lib/hash-utils.ts`) is

```ts
if (isDuplicable(obj)) {
  return rbObjRespondTo(obj, "dup") ? (rbFSend(obj, "dup") as T) : rbObjDup(obj);
}
return obj;
```

The inner `rbObjRespondTo(obj, "dup") ? … : rbObjDup(obj)` ternary is an arm Rails does not have: Ruby's
`dup` is one send, which reaches an overriding `dup` or `Object#dup` (`rb_obj_dup`) by method lookup. The same
shape sits in the `Hash` arm above it (`rbObjRespondTo(obj, "dup") ? obj.dup() : dup(obj)`, Rails
`deep_dup.rb:43-44` `hash = dup`). `rbFSend(obj, "dup")` should dispatch both cases itself, falling back to
`rbObjDup` when the receiver defines no `dup`.

That dispatch is owned by the dep `rbfsend-does-not-dispatch-kernel-dup-or-clone`. This story
owns only the `hash-utils.ts` change.

## Acceptance criteria

- [ ] `deepDup`'s fallback arm is `isDuplicable(obj) ? rbFSend(obj, "dup") : obj` and its Hash arm sends `dup`
      once, with no `rbObjRespondTo(obj, "dup")` test left in `hash-utils.ts`.
- [ ] `packages/activesupport/test/core-ext/object/deep-dup.test.ts` and
      `packages/activemodel/test/error.trails.test.ts` pass.
