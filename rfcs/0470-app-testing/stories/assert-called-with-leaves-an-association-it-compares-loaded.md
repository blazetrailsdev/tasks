---
title: "assert-called-with-leaves-an-association-it-compares-loaded"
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

In Rails a comparison with an Array loads the receiver: `Relation#==` calls
`records` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:1288`),
which calls `load` (`:1207`), and `CollectionProxy#==` calls `load_target`. So after
Minitest's `Mock` has compared an argument, a later read of that relation runs no
query and answers the rows of the call.

`loadAtCall` (`packages/activesupport/lib/testing/method-call-assertions.ts`) does
this only for a relation that is not an association and has nothing to preload. For
an unloaded association, or a relation with `includes` or `preload`, it loads a copy
and leaves the argument unloaded:

```ts
await assertCalledWith(object, "foo", [posts], {}, async () => {
  object.foo(author.posts);
  await Post.deleteAll();
  await author.posts.records(); // [] here, the posts of the call in Rails
});
```

The load cannot simply run on the argument under the lock. A preload waits for
another pool, and a `loadTarget` the block already started waits for the same lock
(`loadingTarget`, `packages/activerecord/lib/associations/collection-association.ts:454`);
both deadlock (review of trails#12178).

## Acceptance criteria

- After a mocked call compares an unloaded association, or a relation that preloads,
  the argument is loaded with the rows of the call and with its preloads, and a later
  read of it runs no query of its own.
- A read by the block while that load runs waits for it and sees the preloads.
- No lock of one pool is held while another pool is waited for, and no lock is held
  while a load that the block started is waited for.
- A test on the canonical `Author` and `Post` models covers each and fails on the old
  code.
