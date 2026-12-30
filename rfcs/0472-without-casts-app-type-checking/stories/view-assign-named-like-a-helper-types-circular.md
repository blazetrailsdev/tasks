---
title: "A view assign named like a helper (tag) types as an infinitely circular Bare"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12050
claim: "2026-12-30T00:22:14Z"
assignee: "abstract-class-model-compiles-under-trails-tsc"
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/templates/bookshelf/app/views/tags/show.html.tse` reads the controller's `tag`
(`TagsController#show`, `declare tag: Tag`). trails-tsc's view shim types a free name through
`Scope<K>` (`packages/trails-tsc/lib/plugins/tse.ts`, `scopeTypes`), where `View` intersects
`ActionView::Base` (which carries the `tag` helper, `actionview/lib/action_view/helpers/tag_helper.rb`)
with the controller's ivars. For `K = "tag"` the result is `Bare<View["tag"]>` over an overloaded
helper intersected with a `Tag` record, and `tsc` reports
`TS5114: Instantiations of type 'Bare' appear infinitely circular` at the `let tag = __lookup("tag", ...)` line
of `.trails/views/tags/show.html.tse.ts` (found while verifying trails#11265).

In Rails an instance variable `@tag` and the `tag` helper never collide: `@tag` is an ivar, `tag` a method.

## Acceptance criteria

- A view whose controller assigns an ivar named like a view helper (`tag`) type-checks: the controller
  assign wins as Rails' `@tag` would be read, with no TS5114.
- A build-views test renders a view reading a `tag` assign and asserts no diagnostic.
