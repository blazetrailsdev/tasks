---
title: "merge-reads-the-grouped-flag-of-a-scoped-relation-type"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12176
claim: "2027-01-01T16:51:44Z"
assignee: "a-broadcast-partial-gets-its-record-as-a-typed-local"
blocked-by: null
closed-reason: null
---

## Context

`merge<U extends Base, H extends boolean>(other: Relation<U, H>)` (`packages/activerecord/lib/relation.ts:2387`) infers from its argument whether it is grouped. An app's relation type is an intersection, such as `MembershipScopes & Relation<Membership>` (`examples/chat/app/models/membership.ts`). For that argument `H` was once inferred as `boolean`, so the merged relation was `Relation<Subscription, boolean>` and its `count()` a number or a hash.

It is not stable: `examples/chat/app/models/room/message-pusher.ts:85` failed the examples type check in CI on trails#12155 at `fc41206a0d` (TS2322), and passed at `9764da5a67` and on a developer's machine, with no change to that file. The cause was not reproduced. The likely one is that TypeScript compares an intersection member by member, and a limit it meets in a recursive type depends on what it checked before. The file now casts the result `as Relation<Subscription>`, as its two sibling methods did already.

Rails' `merge` keeps the receiver's own kind: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/spawn_methods.rb:33-43`.

## Acceptance criteria

- [ ] `merge` reads the grouped flag of an intersection such as `Scopes & Relation<Post>` without comparing every member, with a type test in `packages/activerecord/dx-tests` for a grouped and an ungrouped argument.
- [ ] The three `as Relation<Subscription>` casts in `message-pusher.ts` are gone, and `pnpm examples:typecheck` passes.
