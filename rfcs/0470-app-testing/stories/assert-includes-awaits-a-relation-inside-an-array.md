---
title: "assertIncludes awaits a relation inside an Array"
status: in-progress
updated: 2027-01-01
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12178
claim: "2027-01-01T18:51:52Z"
assignee: "assert-called-with-reads-nested-relations-at-the-call"
blocked-by: null
closed-reason: null
---

## Context

`assertIncludes([Post.where({ id: post.id })], [post])` raises a `TypeError` even
when it is awaited. `collectionIncludes`
(`packages/activesupport/lib/testing/assertions.ts:1004`) asks `rbEqual` for each
element and raises when it answers a promise, so `assertIncludes` and
`assertNotIncludes` cannot answer.

Minitest sends `include?` (`assert_includes`,
`vendor/minitest/v6.0.6/lib/minitest/assertions.rb:239`), which is
`rb_ary_includes`: `rb_equal_opt` / `rb_equal` on each element, stopping at the
first match (`vendor/ruby/v3.3.11/array.c`). Rails compares the records.

trails#12168 gave `assertEqual` this through `equal` (`assertions.ts:1306`), which
records the pending comparisons of the `rbEqual` walk and awaits them in order.

Converged shape: the Array arm of `collectionIncludes` compares each element with
`equal`, awaits a pending answer before it goes on, and stops at the first match.
An Array with no relation still answers synchronously.

## Acceptance criteria

- An awaited `assertIncludes` and `assertNotIncludes` on an Array that holds a
  relation, bare or inside a container, give the answer Ruby's `include?` gives.
- Elements after the first match are not queried.
- The return type is `true | Promise<true>` where the static type holds a relation,
  as `EqualityResult` does for `assertEqual`.
- `aryIncludes` itself still raises.
- A test on the canonical `Post` model covers each and fails on the old code.
