---
title: "assert-called-with-a-relation-matches-any-array"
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

`Mock#call` in `packages/activesupport/lib/testing/method-call-assertions.ts:102-104`
matches arguments with `caseEqual(mod, args[i]) || rbEqual(mod, args[i])`, and
keyword arguments the same way (`:122`). A relation compared with records answers
a promise, which reads as true. So `assertCalledWith(obj, "m", [Post.all()], block)`
passes when the method was called with any Array. Two plain relations compare
correctly since trails#12122, which fixed the same bug in `assertEqual` and
`assertChanges` but did not touch this file.

In Rails, `assert_called_with`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/testing/method_call_assertions.rb`)
goes through `Minitest::Mock`, whose `mod === a or mod == a` compares the records.

## Acceptance criteria

- `assertCalledWith` with a relation as an expected argument or keyword fails when
  the records differ: it awaits the comparison, or raises where it cannot.
- A test on a canonical model covers both and fails on the old code.
