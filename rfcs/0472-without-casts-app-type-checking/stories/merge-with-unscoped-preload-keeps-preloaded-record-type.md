---
title: "Relation#merge with a relation that unscopes the preload still types records Preloaded"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12007
claim: "2026-12-29T02:15:34Z"
assignee: "connects-to-is-synchronous-and-callable-from-a-class-body"
blocked-by: null
closed-reason: null
---

## Context

`Relation#merge(other: Relation<U, H>)` answers `Relation<T, …, M>`
(`packages/activerecord/lib/relation.ts`, the `merge` overloads in the
`Relation` interface), keeping the receiver's record type `T`. After
trails#11277 `T` can be `Preloaded<Model, K>`. Rails' merger replays the
other relation's `unscope` values (`NORMAL_VALUES`,
`vendor/rails/v8.0.5.2/activerecord/lib/active_record/relation/merger.rb`),
so `Book.includes("author").merge(Book.unscope(":includes"))` drops the
preload at run time while its type still says `Preloaded<Book, "author">`:
`book.author.name` type-checks and reads a promise.

`unscope` / `except` already answer the model type `M` when they remove
`includes` / `eagerLoad` / `preload` (same interface). The relation type does
not record which unscopes a relation carries, so `merge` cannot tell a
preload-dropping `other` from any other one today.

## Acceptance criteria

- `merge` with a relation that unscopes `includes`, `eagerLoad` or `preload`
  answers a relation whose record type is the model `M`, not `Preloaded`.
- `merge` with a relation that does not (`Book.includes("author").merge(Book.published())`)
  keeps `Preloaded`.
- Type tests for both in `packages/activerecord/virtualized-dx-tests/virtualized-patterns.test-d.ts`.
- If the only sound typing is to answer `M` for every relation-valued
  `merge`, say so in the PR body with the cases it costs.
