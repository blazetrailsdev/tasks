---
title: "activerecord: a has_many reader rejects a method name that does not exist"
status: draft
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A call of a method that does not exist on a `has_many` reader passes the type check of an app. Checked with
`trails build` in `examples/devise-gallery`, where `Everything` has `hasMany("identities")`:

```ts
await everything.identities.findBang(1);
await everything.identities.notAMethodAtAll(1);
```

Neither line is an error, and both raise "is not a function" at run time. The first was written by mistake in
trails#12207, where only an integration test found it.

`packages/activerecord/lib/associations/collection-proxy.ts:61` declares `AssociationProxy<T, TExtensions>`, and
`TExtensions` defaults to `Record<string, (...args: any[]) => any>`. It is intersected into the type, so a reader with
no extension answers any string key with a function that returns `any`.

In Rails an unknown name raises `NoMethodError`: `method_missing` delegates only what the model responds to
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/delegation.rb:117`). The names that do resolve are the
relation's own, the model's class methods and scopes, and those of an `extending` module or association block.

## Acceptance criteria

- The default of `TExtensions` adds no members, so a reader has the relation's members, the scopes and class methods
  of its model, and the members of an extension that the association declares.
- A type test has `@ts-expect-error` on an unknown method of a `hasMany` reader, and fails without the change.
- A scope, a class method and an extension method called on a reader still type-check, with their own return types.
- `pnpm typecheck` and `pnpm examples:typecheck` pass with no new cast. A call that the change shows to be wrong is
  fixed.
