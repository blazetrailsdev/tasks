---
title: "includes / preload / eagerLoad type nested preload specs as Preloaded"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12027
claim: "2026-12-29T14:45:40Z"
assignee: "editor-plugin-reports-a-promise-as-a-view-condition"
blocked-by: null
closed-reason: null
---

## Context

`includes` / `preload` / `eagerLoad` infer `Preloaded` for the top-level
singular readers they load (trails#11277): `PreloadedBy<T, A>` in
`packages/activerecord/lib/associations/singular-association.ts` reads a
string, an array, or a hash's required keys. A nested spec marks only its
key: `Review.includes({ book: "author" })` answers
`Relation<Preloaded<Review, "book">, false, Review>`, so `review.book.name`
type-checks and `review.book.author.name` still reads
`Author | AssociationNotLoaded<…>` and a view must cast or await.

Rails' reader loads synchronously
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/associations/singular_association.rb:7-15`),
and the preloader walks the nested hash
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/associations/preloader/branch.rb`),
so every level a nested spec names is loaded at run time.

`PreloadedNames` is written non-recursively over `AssociationSpec` on
purpose: a naive recursive alias over the recursive `AssociationSpec` type
hit TS5114 ("instantiations appear infinitely circular") in
`association-scope.ts`, `persistence.ts` and tests. It returns `never` for a
non-tuple array (`number extends A["length"]`) before recursing, which is the
guard a deeper walk needs to keep.

## Acceptance criteria

- `Review.includes({ book: "author" })` types `review.book.author` as loaded:
  the `book` reader's type is itself `Preloaded<Book, "author">`, to any
  depth the spec names, for hash values that are a string, an array or a
  nested hash.
- A union-typed or non-literal nested name still loads nothing, as the
  top-level rule does.
- Type tests in `packages/activerecord/virtualized-dx-tests/virtualized-patterns.test-d.ts`;
  workspace `pnpm typecheck` stays clean (no TS5114).
- The "Nested preloads are not typed" limit is no longer true of the
  playground: a bookshelf view reading two levels needs no cast.
