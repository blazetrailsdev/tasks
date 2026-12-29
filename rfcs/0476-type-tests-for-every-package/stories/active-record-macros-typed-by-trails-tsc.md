---
title: "trails-tsc types the members Active Record's own macros create"
status: in-progress
updated: 2026-12-29
rfc: "0476-type-tests-for-every-package"
cluster: type-checker-integration
packages: ["activerecord-cli", "activerecord", "activemodel"]
deps: []
deps-rfc: []
est-loc: 450
priority: null
pr: trails#12030
claim: "2026-12-29T17:35:56Z"
assignee: "active-record-macros-typed-by-trails-tsc"
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord-cli/lib/type-virtualization/walker.ts` (`readThisCall`) reads a closed list of calls in a model's static block. Five Rails macros that create members named by their arguments are not on it. Run against trails on 2026-12-28, each of these was an error (TS2339 or TS2551) on a model that makes the call, while an `enum` predicate in the same run was typed:

| Macro                                      | Missing member                                     |
| ------------------------------------------ | -------------------------------------------------- |
| `hasSecurePassword()`                      | `password`, `passwordConfirmation`, `authenticate` |
| `hasSecureToken("authToken")`              | `regenerateAuthToken`                              |
| `storeAccessor("settings", ["color"])`     | `color`                                            |
| `delegatedType("entryable", { types: … })` | `isMessage`                                        |
| `acceptsNestedAttributesFor("posts")`      | `postsAttributes`                                  |

`examples/devise-gallery/app/models/teammate.ts` and `packages/activerecord/test/models/user.ts` declare `password` by hand.

## Acceptance criteria

- The walker and `synthesize.ts` handle the five macros. The members, their names and their types come from the port and from the vendored Ruby, including the ones not in the table, such as those `hasSecurePassword` names from its attribute and the scopes `delegatedType` adds.
- `trails-tsc` and the editor plugin give the same result.
- An argument that is not a literal is skipped. A member the model already declares is not declared twice.
- A type test covers each macro: a member is typed, and a misspelled one is an error.
- A hand-written `declare` that only stood in for one of these members is deleted.
- If the total is over the LOC limit, `delegatedType` moves to a story of its own.
