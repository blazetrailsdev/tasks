---
title: "A scope call on a relation costs 55 µs; profile where it goes"
status: draft
updated: 2026-12-02
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`scripts/bench/activerecord-relation-delegation.mts` (trails#11000) times calls on a relation against built `dist`, outside vitest. On Node 26.13.0, best of 5 runs:

| Call                                                                                               | ns per call |
| -------------------------------------------------------------------------------------------------- | ----------: |
| `rel.scoping(() => Post.answer())`                                                                 |         500 |
| `rel.answer()`, a delegated class method                                                           |         550 |
| `rel.newestFirst()`, a scope whose body is `this.order({ created_at: "desc", id: "desc" })`        |      56,000 |
| `Post.withDetails().newestFirst().limit(20)`, the `/feed` chain of `examples/twelve-dollar-server` |      94,000 |

Delegation and `scoping` account for about 0.5 µs of the scope call. The other 55 µs is the scope itself: `scope`'s generated class method (`packages/activerecord/lib/scoping/named.ts`, `this.all()._execScope(...args, body)`; Rails `vendor/rails/v8.0.5.2/activerecord/lib/active_record/scoping/named.rb:154-190`), `all`, and one `order` on the spawned relation. The `/feed` chain builds its relation, unloaded, in 94 µs of a request the example's README puts at about 1,400 µs.

Nothing here was profiled. The host was shared and loaded, so the figures are approximate, but the ratio to the 500 ns floor is not noise.

RFC 0241 (closed) holds `relation-clone-without-property-descriptors` and `relation-clone-descriptor-fallback`; check their state first, since relation cloning is one candidate for the cost.

## Acceptance criteria

- [ ] A CPU profile of `rel.newestFirst()` from the bench names where the 55 µs goes, split between `all`, `_execScope` / `scoping`, the relation spawn, and `order`'s argument processing.
- [ ] The split is recorded in this story, and each part that is not Rails' own work (`named.rb:154-190`, `relation/query_methods.rb` `order`) is fixed here if it fits, or filed as its own story with the profile's figure.
- [ ] The bench's scope and `/feed` rows are re-run and the new figures recorded.
