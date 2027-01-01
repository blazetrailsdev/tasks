---
title: "with-accepts-an-association-proxy"
status: in-progress
updated: 2027-01-01
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12167
claim: "2027-01-01T15:26:10Z"
assignee: "trails-tsc-resolves-a-macros-class-through-its-import"
blocked-by: null
closed-reason: null
---

## Context

`Post.with({ cte: author.posts })` runs, and Rails accepts it: a CTE value may be
any `ActiveRecord::Relation`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/query_methods.rb`,
`build_with_expression_from_value`), which `CollectionProxy` is. The type refuses
it. `WithArg` (`packages/activerecord/lib/relation/query-methods.ts:174`) takes a
`Relation<any, boolean, any>`, and `AssociationProxy<Post>` is not assignable to
that, because `CollectionProxy#reload`
(`packages/activerecord/lib/associations/collection-proxy.ts:359`) returns
`Promise<Omit<this, "then">>` where `Relation#reload`
(`packages/activerecord/lib/relation.ts:513`) returns
`Promise<LoadedRelation<this>>`. Found in the review of trails#12122, whose test
in `packages/activerecord/test/cases/relation/with.trails.test.ts` carries a
`@ts-expect-error` for it.

## Acceptance criteria

- `Post.with({ cte: author.posts })` type-checks, and a type test in
  `packages/activerecord/dx-tests/` holds it.
- The `@ts-expect-error` in `with.trails.test.ts` is deleted.
