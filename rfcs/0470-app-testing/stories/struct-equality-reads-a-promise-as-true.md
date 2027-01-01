---
title: "struct-equality-reads-a-promise-as-true"
status: in-progress
updated: 2027-01-01
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12149
claim: "2027-01-01T02:21:33Z"
assignee: "struct-equality-reads-a-promise-as-true"
blocked-by: null
closed-reason: null
---

## Context

`recursiveEqual` in `packages/ruby-compat/lib/struct.ts:197` reads
`!rbEqual(rstructGet(s, i), rstructGet(s2, i))`. When a member is a relation and
the other Struct holds an Array, `Relation#equals`
(`packages/activerecord/lib/relation.ts:1639`) answers a promise, which reads as
true, so the two Structs compare equal whatever the records are. The Array and
Hash arms of `equalOrEql` (`packages/ruby-compat/lib/rb-equal.ts`) raise a
`TypeError` there. Ruby's `recursive_equal`
(`vendor/ruby/v3.3.11/struct.c:1366`) compares the members' answers.

## Acceptance criteria

- `==` on two Structs whose member comparison answers a promise raises the
  `TypeError` the Array and Hash arms raise, and never answers true.
- `assertEqual(new S(Post.all()), new S([]))` fails, and a test on a canonical
  model covers it and fails on the old code.
