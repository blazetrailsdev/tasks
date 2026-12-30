---
title: "A scope type-checks on a value that may be one of several relations"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12068
claim: "2026-12-30T14:09:42Z"
assignee: "controller-render-object-spread-leaves-the-view-unresolved"
blocked-by: null
closed-reason: null
---

## Context

A scope called on a value that may be one of several relation or proxy types is TS2769, "No overload matches this call". Probed at 052efa13a4 (trails#12050) and on main before it, with `Cat` and `Dog` extending `Animal`, which declares `scope("newest")` and an enum with `active`:

```ts
[Cat.all(), Dog.all()].map((rel) => rel.newest());
[Cat.all(), Dog.all()].map((rel) => rel.active());
declare const p: CollectionProxy<Cat> | CollectionProxy<Dog>;
p.newest();
declare const q: AssociationProxy<Cat> | AssociationProxy<Dog>;
q.newest();
```

The class side of this was fixed in trails#12050: `[Cat, Dog].map((klass) => klass.newest())` compiles, because the signature infers the class (`this: __Class`) and answers `Relation<__Class["prototype"]>`. The relation side is the `relation` string in `scopeLine` (`packages/activerecord-cli/lib/type-virtualization/synthesize.ts:1208`), which infers `__Record` and `__Model` from `this: { _take?: __Record | null; model: new (...args: any[]) => __Model }`. `Relation<Cat | Dog>` works.

In Rails a scope is also defined on the relation through `generate_relation_method(name)`, after the singleton method (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/scoping/named.rb:173-191`), so every subclass's relation answers it.

Converged shape: a scope is callable on a union of relations or proxies and answers the relation of the union, as it is on a union of classes. Inferring the receiver whole, as the class side does, is the first thing to try.

## Acceptance criteria

- The four calls above compile, and `rel.newest()` answers a relation whose records are `Cat | Dog`.
- The existing scope cases in `packages/activerecord/dx-tests/virtualized/virtualized-patterns.test-d.ts` stay clean, the preloaded-record one included.
- A union case is added there and fails before the change.
