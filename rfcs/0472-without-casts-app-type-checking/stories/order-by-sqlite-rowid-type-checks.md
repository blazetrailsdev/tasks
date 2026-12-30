---
title: "order({ rowid }) type-checks on a SQLite model"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12060
claim: "2026-12-30T03:45:51Z"
assignee: "actionview-and-actioncable-logger-slots-are-typed"
blocked-by: null
closed-reason: null
---

## Context

`Relation#order` (`packages/activerecord/lib/relation.ts:2345-2348`) checks the keys of a hash argument against the model's declared columns (`CheckedHash`, added in trails#12027). SQLite's `rowid` is a real column that no schema lists, so `StoryDep.where({ story_id: id }).order({ rowid: "asc" })` is TS2769, "Type 'string' is not assignable to type 'never'". trailmap has five such calls: three in `app/controllers/story-pages-controller.ts` and two in `app/models/concerns/dep-graph.ts`.

Rails accepts it. `preprocess_order_args` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/query_methods.rb:2120-2150`) passes any hash key that looks like a column name to `order_column`, and does not look it up in the schema.

Found while checking trails#12050 against trailmap, which has to upgrade past trails#12027 to hit it.

## Acceptance criteria

- `order({ rowid: "asc" })` type-checks on a model whose table is a SQLite rowid table, and a misspelled column is still a type error.
- A case under `packages/activerecord/dx-tests/virtualized/` covers both.
- trailmap's five calls compile with no cast.
