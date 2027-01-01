---
title: "awaited assertions compare a relation nested in a container"
status: in-progress
updated: 2027-01-01
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: 2
pr: trails#12168
claim: "2027-01-01T15:52:03Z"
assignee: "case-equality-and-cmp-read-a-promise-as-true"
blocked-by: null
closed-reason: null
---

## Context

`assertCalledWith(obj, "m", [[{ posts: Post.all() }]], {}, async () => ...)` raises
a `TypeError` when the code under test passes the records as an Array, even if the
records are equal and the block is async. Only a relation that is itself the
argument or keyword is compared after the block: trails#12144 records the promise
`caseEqual` answers (`#caseEqual` and `awaitComparisons`,
`packages/activesupport/lib/testing/method-call-assertions.ts:156,172`). A relation
inside an Array, Hash, Struct or Data reaches the synchronous walk of `equalOrEql`
(`packages/ruby-compat/lib/rb-equal.ts:188,262`) or of Struct and Data
(`packages/ruby-compat/lib/struct.ts:205,568`), which raises on the promise of
`Relation#equals`.

`assertEqual` and `refuteEqual` have the same limit: `equal`
(`packages/activesupport/lib/testing/assertions.ts:1253`) only looks at a relation
that is the operand itself.

Minitest's `Mock` runs `mod === a or mod == a` for arguments and
`ev === av or ev == av` for keywords (`lib/minitest/mock.rb:193,212` in the
minitest 5.27.0 gem, not vendored), so Rails compares the records at any depth:
`recursive_equal` (`vendor/ruby/v3.3.11/array.c:5068`), `eql_i`
(`vendor/ruby/v3.3.11/hash.c:3714`) and `recursive_equal`
(`vendor/ruby/v3.3.11/struct.c:1366`) send `==` to each element.

Converged shape: where the assertion is awaited, the nested comparison is awaited
too and its answer decides the assertion. The synchronous `==` of a container
keeps raising, since it has nothing to await.

## Acceptance criteria

- With an async block, `assertCalledWith` whose argument or keyword holds an
  unloaded relation inside an Array, Hash, Struct or Data passes when the records
  are equal and fails with `MockExpectationError` when they differ.
- An awaited `assertEqual` and `refuteEqual` on such containers give the answer
  Ruby's `==` gives.
- With a synchronous block, and for `rbEqual` itself, the `TypeError` stays.
- A test on a canonical model covers each and fails on the old code.
