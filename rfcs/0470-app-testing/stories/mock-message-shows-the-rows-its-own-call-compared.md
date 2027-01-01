---
title: "mock-message-shows-the-rows-its-own-call-compared"
status: in-progress
updated: 2027-01-01
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12185
claim: "2027-01-01T21:57:22Z"
assignee: "assert-called-with-leaves-an-association-it-compares-loaded"
blocked-by: null
closed-reason: null
---

## Context

Minitest's `Mock` compares and raises inside the mocked call
(`mod === a or mod == a`, `lib/minitest/mock.rb:193,212` in the minitest 5.27.0 gem,
not vendored), so its message inspects the argument as it was at that call.

trails raises later, in `Mock#awaitComparisons`
(`packages/activesupport/lib/testing/method-call-assertions.ts`), and shows the rows
that the comparison read. Those rows are in `#loads`, a Map keyed by relation for the
whole mock. Where one unloaded association is passed to two calls, the second call
replaces the rows of the first:

```ts
mock.expect("call", null, [[]]);
mock.expect("call", null, [[]]);
mock.call(author.posts);
await Post.deleteAll();
mock.call(author.posts);
await mock.awaitComparisons(); // "... [#<ActiveRecord::Associations::CollectionProxy []>]"
```

The comparison is right and only the message is wrong. `assertCalledWith` expects one
call, so only a direct user of `Mock` reaches this (review of trails#12178).

Converged shape: each `MockComparison` holds the loads of its own call, and its
message reads those.

## Acceptance criteria

- The message of a failed comparison shows the rows its own call compared, also where
  a later call passed the same relation.
- `awaitComparisons` still waits for every load of the mock before it raises.
- A test on the canonical `Author` and `Post` models covers it and fails on the old
  code.
