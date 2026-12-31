---
title: "Correct the types the as never casts with many callers hide"
status: in-progress
updated: 2026-12-31
rfc: "0476-type-tests-for-every-package"
cluster: null
packages:
  [
    "activerecord",
    "actionpack",
    "trailties",
    "jbuilder",
    "html-sanitizer",
    "actionview",
    "activerecord-cli",
  ]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12126
claim: "2026-12-31T17:00:26Z"
assignee: "correct-the-types-the-casts-with-many-callers-hide"
blocked-by: null
closed-reason: null
---

## Context

`correct-the-types-the-last-casts-to-never-hide` corrected the type under most `as never` casts in `packages/*/lib`. These casts are left, each over a type that can be corrected but whose correction reaches many callers:

- `packages/activerecord/lib/associations/collection-proxy.ts:296`, `:309`, `:315`: `Relation` does not satisfy `FinderRelation` (`packages/activerecord/lib/relation/finder-methods.ts:37`), first at `where`, whose zero-argument form returns a `WhereChain`.
- `packages/activerecord/lib/relation/batches.ts:180`, `:196`: the batch helpers take `Relation<Base>` where `inBatches` yields `Relation<T>`, and `Relation` is invariant in `T`.
- `packages/actionpack/lib/action-dispatch/http/response.ts:492`: `body` is typed `string`, and its last arm returns the stream, as `vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/http/response.rb` does.
- `packages/trailties/lib/application/finisher.ts:120`, `:337`, `:338`: `onLoad` hands over an `unknown`, and `typeof value === "function"` narrows it to `Function`, not to `AnyClass`.
- `packages/jbuilder/lib/jbuilder-template.ts:63`, `:181`, `:184`, `:186`: `Jbuilder.new` types only its own constructor's arguments, and the template's `Options` and `ViewContext` are not Action View's `RenderOptions`, `Collection` and `Base`.
- `packages/html-sanitizer/lib/loofah/concerns.ts:128`, `:146`: `HtmlFragmentClass` constructs from `never`; the HTML4 and HTML5 fragments take different document classes.
- `packages/actionview/lib/helpers/tags/collection-check-boxes.ts:64`: `CollectionHelpersHost` declares `_options` public, and `packages/actionview/lib/helpers/tags/base.ts:30` declares it protected.
- `packages/activerecord-cli/lib/type-virtualization/import-extends-walker.ts:106`: `unwrapped` takes a TypeScript 7 node, and `withTypeScript` runs it over a `typescript-5` one.

## Acceptance criteria

- Each listed cast is removed by correcting the type it hides: the host interface, the parameter or the declared return. None becomes `as unknown as` or `any`.
- A cast TypeScript cannot do without is named in the PR with the limit that forces it.
- A mismatch that is a wrong behaviour against Rails is fixed, or filed with the Rails `file:line`.
- Nothing else changes at run time.
