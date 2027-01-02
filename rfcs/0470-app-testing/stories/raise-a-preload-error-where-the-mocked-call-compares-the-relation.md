---
title: "A mocked call raises the preload error of a relation that is also unequal"
status: in-progress
updated: 2027-01-02
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12197
claim: "2027-01-02T00:55:29Z"
assignee: "a-mocked-call-reads-every-preload-of-its-argument-at-the-call"
blocked-by: null
closed-reason: null
---

## Context

`assertCalledWith` compares a relation with its expected argument after the block, and reports an error of the relation's preloads only when every comparison is equal. `Mock#awaitComparisons` (`packages/activesupport/lib/testing/method-call-assertions.ts`) throws the `MockExpectationError` of an unequal comparison before it checks the `settle()` results that hold the preload error.

`object.foo(Author.where({ id: 1 }).includes("noSuchAssociation"))` with `[[]]` expected raises `MockExpectationError`. In Ruby, `Relation#==` calls `records` (`activerecord/lib/active_record/relation.rb:1288`), and `load` runs the preloads in `exec_queries` (`relation.rb:1207`) before anything is compared, so `AssociationNotFoundError` is raised inside the call. Found in the review of trails#12185; main did the same before it.

Checking all `settle()` results first is not the answer. `[[], []]` against `[unequalRelation, failingRelation]` must still raise for the first unequal relation ("raises for the first unequal relation, not for the error of a later one" in `packages/activerecord/test/cases/assertions/assertion-messages.trails.test.ts`), because Ruby compares left to right and never reaches the second.

Converged shape: the records that the comparison of one relation waits for include its preloads, so a preload error is raised where that relation is compared, in the order of the arguments. A preload that has to wait for a reader (another database, a scope that takes the owner) starts in `awaitComparisons`, before the comparison is awaited, and no lock is held while it waits.

## Acceptance criteria

- A mocked call with a relation whose preload fails raises the preload's error, also where its rows are unequal to the expected ones.
- "raises for the first unequal relation, not for the error of a later one" still passes.
- A preload that waits for a reader still does not deadlock with a block that holds the other database.
- A test on canonical models covers the first point and fails on the old code.
