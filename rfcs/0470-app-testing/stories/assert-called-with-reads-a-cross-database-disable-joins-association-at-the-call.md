---
title: "assert-called-with-reads-a-cross-database-disable-joins-association-at-the-call"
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

Minitest's `Mock` compares the arguments when the mocked method is called, so the
records are those of that moment. trails cannot block there, so `loadAtCall`
(`packages/activesupport/lib/testing/method-call-assertions.ts`) starts the query
of each relation under the adapter lock of its own pool. Statements that the block
runs afterwards wait behind it.

A `disable_joins` association runs one query per step. Each step binds the ids the
last one plucked (`last_scope_chain`,
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/disable_joins_association_scope.rb:22-34`).
Where every step reads one pool, the whole load is under that pool's lock and the
rows are those of the call. Where the steps read two pools, `isLoadedByPool` answers
false and the load takes no lock. The last query then runs after a statement that
the block sends at once, and equal records can compare as unequal:

```ts
await assertCalledWith(object, "foo", [records], {}, async () => {
  object.foo(owner.throughAnotherDatabase);
  await Target.deleteAll();
});
```

Holding the lock of the last pool while the first pool is queried is not an answer:
a block that holds the first pool in a transaction and then queries the last one
would deadlock (review of trails#12178).

## Acceptance criteria

- An unloaded `disable_joins` association whose steps read two databases is compared
  by `assertCalledWith` with the rows as they were at the call.
- No lock of one pool is held while another pool is waited for. The tests under
  "relations of two databases" in `assertion-messages.trails.test.ts` still pass.
- A test on canonical models covers it and fails on the old code.
