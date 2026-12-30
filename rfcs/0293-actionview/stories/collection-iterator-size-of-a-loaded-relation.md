---
title: "CollectionIterator#size answers a loaded relation's record count"
status: draft
updated: 2026-12-30
rfc: "0293-actionview"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`CollectionIterator#size()` (`packages/actionview/lib/renderer/collection-renderer.ts:74`) returns `this.collection.length`. For a loaded relation (`await Post.all().load()`), `length` is a method, so `size()` returns the function. `PartialIteration` is built from it (`collection-renderer.ts:340`), and `isLast()` compares the index with `size - 1`, which is `NaN`: `<as>_iteration.isLast()` is never true. `eachWithInfo` still yields every row, so the rows render.

Rails sends `size` to the collection (`vendor/rails/v8.1.4.1/actionview/lib/action_view/renderer/collection_renderer.rb:47-49`), and `last?` is `index == size - 1` (`:24-26`). A loaded relation's `size` is its record count.

Found by reading in the review of trails#12050 (finding K); not reproduced by running it.

Converged shape: `size()` answers the collection's own size: `collection.length` for an array, the awaited `size()` of a relation.

## Acceptance criteria

- A collection render over a loaded relation gives a partial whose `<as>_iteration.isLast()` is true for the last row only, and whose `size` is the record count.
- A test in `packages/actionview/test/` covers it with a loaded relation and fails before the fix.
