---
title: "A mocked call reads a relation at the call while another flow holds its database"
status: closed
updated: 2027-01-02
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Won't do (operator decision): no real caller passes an unloaded relation to a mocked call. Superseded by mocked-call-raises-for-a-relation-it-would-have-to-query, which raises instead of reading the relation at the call."
---

## Context

A mocked call reads its argument at the call, with the locks of every pool that the query or its preloads need, where the call can get them without waiting for another flow (`readWithLock` / `Read#isReady` in `packages/activesupport/lib/testing/method-call-assertions.ts`). Where another flow already holds one of those pools, waiting for it with a lock in hand could deadlock, so the call falls back:

- A two-database `disable_joins` association is filtered in memory (`filterResult`), unless `isFilterable` is false: a `group`, a `select`, an eager load, or a string key whose column is case-insensitive. Those run once the other pool is free.
- A preload from the held pool (`preloadByPools`'s `later`) runs at the first read or in `awaitComparisons`.
- A `has_many :through` inside another one, where the source scope takes the owner, is still preloaded late even in one database: `isSourcePreloadedByPools` loads only the first level of records between.

So these can hold a change that the block makes after the call. In Ruby `Relation#==` loads in line (`activerecord/lib/active_record/relation.rb:1288`, `:1207`) and the calling thread waits for the other one, so the block cannot run first.

## Acceptance criteria

- A `has_many :through` preload nested in another one, whose source scope takes the owner, holds the rows of the call in one database where the block deletes one of them.
- While another flow holds the other database, a cross-database association with `select` or an eager load is compared with the rows of the call.
- No lock of one pool is held while another pool is waited for.
- Tests on canonical models cover each and fail on the old code.
