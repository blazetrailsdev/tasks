---
title: "A mocked call reads every preload of its argument at the call"
status: in-progress
updated: 2027-01-02
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12197
claim: "2027-01-02T00:55:29Z"
assignee: "a-mocked-call-reads-every-preload-of-its-argument-at-the-call"
blocked-by: null
closed-reason: null
---

## Context

After a mocked call compares a relation, its preloads run at the call only where they read the relation's own pool. Other preloads (an association in another database, a polymorphic association, a scope that takes the owner) start at the first read or in `awaitComparisons` (`seat`, `seatRecords` and `seatTarget` in `packages/activesupport/lib/testing/method-call-assertions.ts:384-500`; the test is `isPreloadedByPool`, `:76`; from trails#12185). So such a preload can hold a change that the block made after the call, and until it runs the argument is not loaded: `size` in the block runs a query.

In Ruby, `Relation#==` calls `records` (`activerecord/lib/active_record/relation.rb:1288`) and `load` runs the preloads in the same call (`relation.rb:1207`), so the argument is loaded with the preloads of the call before the block goes on.

They wait because a preload that needs the lock of another pool would deadlock with a block that holds that pool and reads the argument.

Converged shape: the rows of every preload are read at the call, each under its own pool's lock and never while another pool is waited for. A polymorphic association and a scope that takes the owner resolve to their queries once the rows are known, so those that stay in one pool run under the lock that the rows already hold.

## Acceptance criteria

- A relation that preloads a polymorphic association, or one whose scope takes the owner, in its own database holds the preloaded rows of the call where the block deletes one of them.
- The same holds for a preload from another database, where its keys are known without the relation's rows or can be filtered afterwards.
- The tests on "relations of two databases" in `packages/activerecord/test/cases/assertions/assertion-messages.trails.test.ts` still pass, the one whose block holds the other database included.
- Tests on canonical models cover each point and fail on the old code.
