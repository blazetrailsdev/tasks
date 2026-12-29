---
title: "through-class-name-over-source-is-pinned-by-a-test"
status: closed
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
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
closed-reason: "Shipped in trails#12011: the className test row and the template cleanup. The route-types note is covered by run-twitter-clone-typecheck-in-ci, which replaces the script with a full trails build."
---

## Context

Three small leftovers from the last review of trails#12011.

- `constantTableTargets` (`packages/activerecord-cli/lib/type-virtualization/constant-table.ts:113`) lets an explicit `className` win over `source` on a `through:` association. Rails reads `options[:class_name]` first (`activerecord/lib/active_record/reflection.rb:190-192`) and asks the source reflection only without it (`:1239-1242`). No test fails if the guard goes: the `through:` rows in `packages/activerecord-cli/test/support/constant-table-app.ts:18-19` have only `source`, and `following` in `examples/twitter-clone/app/models/user.ts` names the same class either way.
- `packages/website/playground/templates/bookshelf/app/views/books/_book.html.tse:6` wraps the rating in `Number(...)`. A float column is typed `number`, so the wrapper does nothing. If `float-attribute-is-boxed-number-but-typed-number` lands first, check whether the line needs it before removing it.
- twitter-clone's `typecheck` script runs `trails build --no-check`, which does not write `.trails/routes-augmentation.d.ts`. The first `.ts` file in the app that calls a route helper will fail the script on a clean checkout. `run-twitter-clone-typecheck-in-ci` replaces the script with a full `trails build`, which writes it.

## Converged shape

The typed target of a `through:` association is the class Rails' `ThroughReflection#klass` resolves: `class_name` when given, else the source's class.

## Acceptance criteria

- `constant-table-app.ts` has a `through:` row whose `className` differs from its source's class, and the test fails when the `className` guard is removed.
- The `Number(...)` wrapper is gone from `_book.html.tse`, or the float type needs it.
- A twitter-clone `.ts` file that calls a route helper type-checks on a clean checkout, or `run-twitter-clone-typecheck-in-ci` has landed.
