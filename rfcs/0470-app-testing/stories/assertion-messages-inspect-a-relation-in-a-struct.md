---
title: "assertion-messages-inspect-a-relation-in-a-struct"
status: in-progress
updated: 2027-01-01
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12144
claim: "2027-01-01T01:28:23Z"
assignee: "assert-called-with-a-relation-matches-any-array"
blocked-by: null
closed-reason: null
---

## Context

A failing `assertNil(new S(Post.all()))`, where `S` is `Struct.new("posts")`,
prints `#<struct posts=[object Promise]>` and starts a query that nothing awaits.
`Struct#inspect` (`packages/ruby-compat/lib/struct.ts:362`), Ruby's
`rb_struct_inspect` (`vendor/ruby/v3.3.11/struct.c:1009`), renders each member
with `rbInspect`, which calls `String(relation.inspect())`.

trails#12122 (Array, Hash, Set) and trails#12135 (an object with no `inspect` of
its own) fixed the other arms in `asyncInspects` / `withInspects`
(`packages/activesupport/lib/testing/assertions.ts`). Neither descends into an
object whose class defines `inspect`. Minitest's `mu_pp`
(`vendor/minitest/v6.0.6/lib/minitest/assertions.rb:127`) is `obj.inspect`, so
Rails shows the records there.

## Acceptance criteria

- A failing synchronous assertion on a `Struct` that holds an unloaded relation
  has no `[object Promise]` in its message and starts no unowned query.
- An awaited assertion shows the records of that relation.
- A test on a canonical model covers both and fails on the old code.
