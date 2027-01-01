---
title: "element-searches-read-a-promise-as-a-match"
status: in-progress
updated: 2027-01-01
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12160
claim: "2027-01-01T12:21:36Z"
assignee: "element-searches-read-a-promise-as-a-match"
blocked-by: null
closed-reason: null
---

## Context

`rbEqual` answers the promise of an async `equals` (`Relation#equals` against an
Array, `packages/activerecord/lib/relation.ts:1639`). The Array, Hash, Struct and
Data walks raise a `TypeError` there (trails#12149), but the element searches read
the promise as true, so the first element always matches:

- `aryDelete` (`packages/ruby-compat/lib/array.ts:1285`), which removes the element,
  and `aryIncludes` (`:1790`)
- the `index` and `rindex` entries (`packages/ruby-compat/lib/array.ts:1948,1956`)
- the item arm of `count` and the `include?` walk
  (`packages/ruby-compat/lib/enumerable.ts:332,1061`)
- `Hash#hasValue`, `#key` and `#rassoc`
  (`packages/ruby-compat/lib/hash.ts:1456,1469,2395`)

With an element whose `equals` is `async () => false`, `aryIncludes([element], 1)`
answers true, `aryDelete([element], 1)` empties the array, and `Hash#hasValue(1)`
answers true. MRI compares each element's answer with `rb_equal_opt` or `rb_equal`
(`rb_ary_includes` and `rb_ary_delete` in `vendor/ruby/v3.3.11/array.c`,
`rb_hash_key` at `vendor/ruby/v3.3.11/hash.c:2354`).

## Acceptance criteria

- Each search above raises the `TypeError` the Array arm of `equalOrEql`
  (`packages/ruby-compat/lib/rb-equal.ts`) raises when a comparison answers a
  promise, and never matches or removes an element on it.
- A test covers each one and fails on the old code, including
  `aryIncludes([Post.all()], [])` on the canonical `Post` model.
