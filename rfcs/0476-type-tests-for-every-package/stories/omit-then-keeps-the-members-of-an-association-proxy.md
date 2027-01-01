---
title: "omit-then-keeps-the-members-of-an-association-proxy"
status: in-progress
updated: 2027-01-01
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12175
claim: "2027-01-01T18:01:14Z"
assignee: "omit-then-keeps-the-members-of-an-association-proxy"
blocked-by: null
closed-reason: null
---

## Context

`await author.posts.reload()` loses the types of the proxy's members. `LoadedRelation<R>` is
`Omit<R, "then">` (`packages/activerecord/lib/relation.ts:115`), and `AssociationProxy` has a string
index signature from its default `TExtensions`
(`packages/activerecord/lib/associations/collection-proxy.ts:62`). `keyof` of such a type is
`string | number`, so `Omit` keeps only the index signatures: `(await author.posts.load()).isLoaded`
is typed `(...args: any[]) => any`, where `isLoaded` is a `boolean`.

`reload`, `clear`, `push`, `concat` and `append` of `CollectionProxy` (lines 239-474 of the same file)
answer `Omit<this, "then">` too, as do `stripThenable`
(`packages/activesupport/lib/strip-thenable.ts:22`), `presence`
(`packages/activesupport/lib/core-ext/object/blank.ts:163`) and pundit's `AuthorizedRecord`
(`packages/pundit/lib/context.ts:21`). In Rails each answers the proxy itself: `reload`, `reset` and
`concat` end in `self` or `reset_scope`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/collection_proxy.rb`).

Found in the work on `with-accepts-an-association-proxy`. A mapped type that renames keys,
`{ [K in keyof R as K extends "then" ? never : K]: R[K] }`, keeps the known members beside an index
signature. TypeScript does not take `Omit<this, "then">` for it, so `stripThenable` has to answer it.

## Acceptance criteria

- `(await author.posts.load()).isLoaded` is a `boolean`, and `reload`, `clear`, `push`, `concat` and
  `append` keep the proxy's members in the same way.
- `presence` and pundit's `authorize` keep the members of an `AssociationProxy`.
- Type tests in `packages/activerecord/dx-tests/` and `packages/pundit/dx-tests/` hold each.
