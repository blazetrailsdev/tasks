---
title: "collection-iterator-size-asks-the-collection"
status: draft
updated: 2026-12-31
rfc: "0293-actionview"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails' `CollectionIterator#size` is `@collection.size`, and `#length` falls back to it
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/renderer/collection_renderer.rb:47-53`). The port reads
`this.collection.length` in both (`packages/actionview/lib/renderer/collection-renderer.ts`, `CollectionIterator`),
because its `Collection` type is `readonly unknown[]`.

Jbuilder wraps a collection that answers `count` and not `size` in `EnumerableCompat`, which defines only `size`
(jbuilder `lib/jbuilder/collection_renderer.rb:52-57`; `packages/jbuilder/lib/collection-renderer.ts`). A probe of
`new SameCollectionIterator(new EnumerableCompat({ each, count }), "p", [])` returned the delegator's
`methodMissing` function from both `size()` and `length()`, where Rails gives the count. That value reaches
`PartialIteration.new(collection.size)` (`collection_renderer.rb:186`) and the notification's `count` (`:159`).

`packages/jbuilder/lib/jbuilder-template.ts` passes the wrapper with `collection as Collection`, which hides the
mismatch. Found in the review of trails#12126.

## Acceptance criteria

- `CollectionIterator#size` and `#length` give the count of a collection that answers `size` and is not an Array.
- Action View's `Collection` type admits what Rails accepts, and `collection as Collection` is gone from
  `jbuilder-template.ts` with no other cast in its place.
- A test renders a jbuilder partial over a collection that has only `each` and `count`, and fails before the change.
