---
title: "A mocked call raises for a relation it would have to query"
status: claimed
updated: 2027-01-02
rfc: "0470-app-testing"
cluster: null
packages: ["activesupport", "activerecord"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: "2027-01-02T19:51:33Z"
assignee: "mocked-call-raises-for-a-relation-it-would-have-to-query"
blocked-by: null
closed-reason: null
---

## Context

`packages/activesupport/lib/testing/method-call-assertions.ts` is the port of Rails' `assert_called_with` and the part of `Minitest::Mock` that it needs. Since trails#12144 it has grown from 475 lines to 1,366 (trails#12178, #12185, #12197). Most of that reads an unloaded relation argument at the mocked call: locks of several pools, preloads, in-memory filtering of cross-database `disable_joins` associations, and hooks that seat the rows on the live relation (`readWithLock`, `:249`, to `withRecords`, `:872`). `packages/activesupport/lib/testing/assertions.ts` carries the types and the `load` option of `equal` for it.

The real bug was `assert-called-with-a-relation-matches-any-array`: a promise read as true, so any Array matched. The later code covers a block that changes the rows between the mocked call and the awaited comparison. A search of the callers in `packages` and `examples` found no test that passes a relation for its own purposes. The ones that do were written for this code: `packages/activerecord/test/cases/assertions/assertion-messages.trails.test.ts`, and two tests in `packages/kaminari/test/models/active-record/paginable-without-count.trails.test.ts` from trails#12185.

In Ruby, `Relation#==` loads the relation inside the call (`activerecord/lib/active_record/relation.rb:1288`), which a synchronous mocked call cannot do here. The operator chose on 2027-01-01 to raise instead of imitating it. This is a deliberate deviation from Rails. `assert_called_with` is in a `:nodoc:` module there.

Converged shape: where the comparison of a mocked call would have to query a relation, `Mock#call` raises an error that names the relation's class and says to load it before the call (`await relation.load()`). Nothing is queried, locked or seated. The error must not be a `MockExpectationError`, because the arguments were not found to be unequal. A loaded relation, and two relations that compare without a query, work as before. `awaitComparisons` stays for a matcher that answers a promise.

Do not file follow-ups for reading an unloaded relation at the call. This replaces `mocked-call-reads-a-relation-at-the-call-while-another-flow-holds-its-database`, which is closed.

## Acceptance criteria

- A mocked call whose comparison needs to query an unloaded relation raises the error above and starts no query. This holds for a positional argument, a keyword, an expected argument, a relation nested in a container, and an unloaded association.
- The call raises with a synchronous and with an async block, and `assertCalledWith` never passes for such an argument, also where the block rescues the error.
- A loaded relation or association passes when its records equal the expected ones and fails with a `MockExpectationError` when they differ.
- Two relations that compare without a query still answer at once, and an async matcher is still awaited and called once.
- The lock, preload, filter and seating code is gone from `method-call-assertions.ts`, with the types and the `load` option in `assertions.ts` that only it used. No module-level `WeakMap` of loads or locks is left.
- `assertEqual`, `assertChanges` and `assertIncludes` still await a relation: their tests in `assertion-messages.trails.test.ts` pass unchanged.
- The tests of the removed behavior, the two kaminari tests included, are deleted or load the relation first. New tests on canonical models cover the first three points.
- `scripts/package-size/baseline.json` is lowered to the new size.
