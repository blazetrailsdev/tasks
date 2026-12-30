---
title: "trails-tsc keeps a scope on relations when the model declares its static by hand"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12081
claim: "2026-12-30T18:18:56Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

Found while merging `main` into trails#12063.

Rails' `scope` defines the class method and then calls `generate_relation_method(name)` (`activerecord/lib/active_record/scoping/named.rb:154-189`), so every relation of the model answers the scope.

trails-tsc drops both halves when the model has a static member of the scope's name. `memberPresent` (`packages/activerecord-cli/lib/type-virtualization/synthesize.ts:1308-1311`) skips the whole rendered line, and the line's `relationScope` overload goes with it. A type-only `declare static ordered: () => UserRelation` therefore removes `ordered` from every `Relation<User>`.

In `examples/chat`, `app/models/user.ts` declares `ordered` and `filteredBy` by hand. `User` also gets a derived `withAttachedAvatar`, which returns a plain `Relation<User>`, so `.withAttachedAvatar().ordered()` picks `Boost`'s overload and fails with TS2769. `app/controllers/autocompletable/users-controller.ts` works around it by listing its own `withAttachedAvatar` type first in a cast. Deleting only the `ordered` declare does not work: five call sites in `accounts-controller.ts`, `accounts/bots-controller.ts`, `rooms/closeds-controller.ts` and `rooms/opens-controller.ts` need the declared `UserRelation`.

## Acceptance criteria

- A model that calls `this.scope("ordered", ...)` and also has `declare static ordered` still gets `ordered` on its relations and collection proxies, in trails-tsc and in the editor plugin. The declared static type is kept for the class call.
- The same holds for a scope derived from a concern's `included` hook, an enum scope and an attachment's `withAttached…` scope.
- `examples/chat`'s autocomplete controller calls `.withAttachedAvatar().ordered()` with no hand-written `withAttachedAvatar` type, and `pnpm examples:typecheck` passes.
- A new test fails on the current code.
