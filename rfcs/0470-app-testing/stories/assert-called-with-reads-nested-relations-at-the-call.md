---
title: "assertCalledWith reads every nested relation as it was at the call"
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

Minitest's `Mock` compares the arguments when the mocked method is called
(`mod === a or mod == a`, `lib/minitest/mock.rb:193,212` in the minitest 5.27.0
gem, not vendored), so the records are those of that moment.

`equal` (`packages/activesupport/lib/testing/assertions.ts:1306`) starts only the
first pending comparison at the call. Each later one waits for those before it, so
that it is not queried after an unequal element
(`recursive_equal`, `vendor/ruby/v3.3.11/array.c:5068`). In `assertCalledWith`, the
block runs on in between:

```ts
await assertCalledWith(object, "foo", [[first, second]], {}, async () => {
  object.foo([firstPosts, secondPosts]);
  await Post.deleteAll();
});
```

`second` can be read after the delete, so equal records compare as unequal.
Arguments that each hold one relation are not affected, since each has its own
`equal` call.

## Acceptance criteria

- `assertCalledWith` with an async block compares every relation inside one
  argument or keyword with the rows as they were at the call, when the block
  changes them afterwards.
  The exception is an unloaded `disable_joins` association whose steps read two
  databases: `assert-called-with-reads-a-cross-database-disable-joins-association-at-the-call`.
- `assertNotEqual([rel, invalid], [[], []])` still passes where `rel` is unequal,
  without the error of the later query
  (`assertion-messages.trails.test.ts`, "stops at the first unequal element, before
  a later relation is queried").
- A test on the canonical `Post` model covers it and fails on the old code.
