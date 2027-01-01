---
title: "assertion messages inspect a relation in a Data"
status: in-progress
updated: 2027-01-01
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: 3
pr: trails#12168
claim: "2027-01-01T15:52:03Z"
assignee: "case-equality-and-cmp-read-a-promise-as-true"
blocked-by: null
closed-reason: null
---

## Context

`assertNil(new D(Post.all()))`, with `D = Data.define("posts")`, prints
`#<data #<Class:0x...> posts=[object Promise]>` and starts a query that nothing
awaits. `asyncInspects` (`packages/activesupport/lib/testing/assertions.ts`) finds
the unloaded relations in an assertion's operands. trails#12144 gave it an arm
for a `Struct` (`isStruct`), but `isStruct` is false for a ruby-compat `Data`
(`packages/ruby-compat/lib/struct.ts`), and `isObjInspected` skips it because its
class defines `inspect`.

Minitest's `mu_pp` is `obj.inspect`
(`vendor/minitest/v6.0.6/lib/minitest/assertions.rb:128`), so Rails shows the
records there.

Converged shape: an arm beside the `isStruct` one that walks the members of a
`Data`.

## Acceptance criteria

- A failing synchronous assertion on a `Data` that holds an unloaded relation has
  no `[object Promise]` in its message and starts no query.
- An awaited assertion shows the records of that relation.
- A test on a canonical model covers both and fails on the old code.
