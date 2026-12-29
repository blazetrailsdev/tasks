---
title: "Relation<T> does not type the model's class methods that the runtime delegates"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12027
claim: "2026-12-29T14:45:40Z"
assignee: "editor-plugin-reports-a-promise-as-a-view-condition"
blocked-by: null
closed-reason: null
---

## Context

Surfaced by trailmap#265 (`app/controllers/logs-controller.ts`).

Rails lets a relation call any of its model's class methods, scoped to the
relation (`relation/delegation.rb` `method_missing` → `scoping { klass.public_send }`).
trails does the same at runtime: `UiAction.where(…).newestFirst` is a function.
But the type `Relation<T>` (`packages/activerecord/lib/relation.ts:319`) carries
none of the model's own statics, so `UiAction.ofKind(kind).newestFirst()` fails `tsc`:
"Property 'newestFirst' does not exist on type 'Relation<UiAction, false>'".

trailmap had to pass the relation in as a parameter instead:
`ofKind(kind, relation = this.all())`, then `UiAction.ofKind(kind, UiAction.newestFirst())`.
The Rails twin chains it as `UiAction.newest_first.of_kind(kind)`.

Expected shape: a relation's type exposes the model's static methods that return a
relation (scopes written as plain statics), typed to return `Relation<T>`.

## Acceptance criteria

- `Model.where(…).someStaticReturningARelation()` typechecks, for a static declared
  on the model class, with the chained call scoped as Rails does.
- A typing test in activerecord covers a two-static chain.
