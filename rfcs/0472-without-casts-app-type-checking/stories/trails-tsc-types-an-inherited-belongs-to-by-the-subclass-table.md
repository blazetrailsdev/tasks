---
title: "trails-tsc-types-an-inherited-belongs-to-by-the-subclass-table"
status: in-progress
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12193
claim: "2027-01-01T23:51:35Z"
assignee: "trails-tsc-lets-a-readable-value-outrank-an-unread-annotation"
blocked-by: null
closed-reason: null
---

## Context

A `belongsTo` on a table-less superclass is typed nullable in every subclass, also where the
subclass's own table has a `null: false` foreign key. In

```ts
export abstract class ApplicationRecord extends Base {
  static {
    this.abstractClass = true;
    this.belongsTo("author");
  }
}
export class Book extends ApplicationRecord {}
```

with `books.author_id` `null: false`, `book.author` is `Author | null | AssociationNotLoaded<…>`.
Written in `Book` itself it is `Author | AssociationNotLoaded<…>`: `isRequiredForeignKey`
(`packages/activerecord-cli/lib/type-virtualization/synthesize.ts`) reads the table of the class being
rendered, and `Book` renders no reader.

Declaring the reader again in `Book` does not compile as it stands (TS2415 and TS2430, "incorrectly
extends"): the hint of `AssociationNotLoaded<T, Hint>`
(`packages/activerecord/lib/associations/singular-association.ts:11`) names the model, so
`Preloaded<Book, 'author'>` is not assignable to `Preloaded<ApplicationRecord, 'author'>`. A subclass
that narrows a `belongsTo` with a `className` of its own meets the same error.

## Acceptance criteria

- `book.author` is not nullable when `books.author_id` is `null: false` and a superclass declares the association, in `trails-tsc` and in the editor.
- The generated subclass compiles against its superclass, also when it narrows the association with a `className` of its own, in a type test.
