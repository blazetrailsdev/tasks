---
title: "case-equality-and-cmp-read-a-promise-as-true"
status: in-progress
updated: 2027-01-01
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 1
pr: trails#12168
claim: "2027-01-01T15:52:03Z"
assignee: "case-equality-and-cmp-read-a-promise-as-true"
blocked-by: null
closed-reason: null
---

## Context

The element searches raise a `TypeError` when `rbEqual` answers the promise of an
async `equals` (story `element-searches-read-a-promise-as-a-match`). Three other
readers of that answer, and `Range#equals`, still take the promise as true:

- `cmp`'s `rb_obj_cmp` arm (`packages/ruby-compat/lib/comparable.ts:208`,
  `rbEqual(a, b) ? 0 : null`; `vendor/ruby/v3.3.11/object.c:1665`). With
  `{ __proto__: { equals: async () => false } }` as the receiver, `cmp(e, 1)`
  answers 0.
- the `!=` send in `sendInternal` (`packages/ruby-compat/lib/object.ts:1966`,
  `!rbEqual(recv, other)`), which answers false for every pending comparison.
- `rbEqq`'s `Kernel#===` arm (`packages/ruby-compat/lib/rb-equal.ts:330`;
  `case_equal`, `vendor/ruby/v3.3.11/object.c:4372`), which hands the promise to
  callers that read it as a boolean: `grep`
  (`packages/ruby-compat/lib/enumerable.ts:274`), the pattern arm of the
  predicates (`:934` before that story), the Array `all?` entry
  (`packages/ruby-compat/lib/array.ts:1994` before that story), and the lazy
  `grep` / `grep_v` (`packages/ruby-compat/lib/enumerator.ts:453,464`).
- `Range#equals` (`packages/ruby-compat/lib/range.ts:340-341`; `range_eq`,
  `vendor/ruby/v3.3.11/range.c:183`), which joins the `begin` and `end`
  comparisons with `&&`. With the same `e`,
  `new Range(e, null).equals(new Range(1, null))` answers true.

`Relation#equals` against an Array is the async `equals` in the tree
(`packages/activerecord/lib/relation.ts:1639`).

## Acceptance criteria

- `cmp`, a sent `!=`, `Range#equals`, and each `===` walk above raise the `TypeError` the Array
  arm of `equalOrEql` (`packages/ruby-compat/lib/rb-equal.ts`) raises when the
  comparison answers a promise, and none reads the promise as true.
- A test covers each one and fails on the old code.
