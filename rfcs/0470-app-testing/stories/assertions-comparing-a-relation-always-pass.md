---
title: "assertions-comparing-a-relation-always-pass"
status: in-progress
updated: 2026-12-31
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12122
claim: "2026-12-31T15:59:48Z"
assignee: "actionview-active-record-unit-registers-its-after-fork-hook"
blocked-by: null
closed-reason: null
---

## Context

`rbEqual` (`packages/ruby-compat/lib/rb-equal.ts:153`) returns
`Boolean(x.equals(b))`. `Relation#equals`
(`packages/activerecord/lib/relation.ts:1637`) and `CollectionProxy#equals` are
async, so the answer is a promise and always reads as true. In
`packages/activesupport/lib/testing/assertions.ts`,
`assertChanges(fn, null, { from: Post.all() }, block)` therefore accepts any
starting value, and `assertEqual(Post.all(), anything)` passes. In Rails,
`Relation#==` compares the records
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb`, `def ==`),
and `assert_changes` calls `from === before`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/testing/assertions.rb`).
Found while fixing trails#12111.

## Acceptance criteria

- `assertChanges` and `assertNoChanges` with a relation as `from:` or `to:` fail
  when the records differ.
- `assertEqual(relation, other)` no longer passes for unequal values: it awaits
  the comparison, or raises where it cannot.
- A test on a canonical model covers each and fails on the old code.
