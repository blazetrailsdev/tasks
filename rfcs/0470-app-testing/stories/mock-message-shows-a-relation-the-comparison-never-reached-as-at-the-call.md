---
title: "mock-message-shows-a-relation-the-comparison-never-reached-as-at-the-call"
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

Minitest's `Mock` raises inside the mocked call (`lib/minitest/mock.rb:193,212` in the
minitest 5.27.0 gem, not vendored), so its message inspects every argument as it was at
that call, including one the comparison never reached.

trails raises in `Mock#awaitComparisons`
(`packages/activesupport/lib/testing/method-call-assertions.ts`). `#caseEqual` loads only
the relations that the comparison reads, so a relation after the first unequal element
has no rows in `#loads`, and `inspect()` queries it after the block:

```ts
await assertCalledWith(object, "foo", [[[post1], 2, []]], {}, async () => {
  object.foo([Post.where({ id: 1 }), 1, Post.where({ id: 2 })]);
  await Post.deleteAll();
}); // the message ends in `1, #<ActiveRecord::Relation []>]`, where Ruby shows post 2
```

The comparison is right and only the message is wrong (review of trails#12178, finding
17). `mock-message-shows-the-rows-its-own-call-compared` changes the same code for rows
that were compared; the two fit in one PR.

Converged shape: where a comparison is pending, every relation in `shown` has its rows
loaded at the call, and the message reads those.

## Acceptance criteria

- The message of a failed mocked call shows each relation in its arguments with the rows
  as at the call, also one that the comparison never reached.
- A call whose comparison needs no query still starts none.
- A test on the canonical `Post` model covers it and fails on the old code.
