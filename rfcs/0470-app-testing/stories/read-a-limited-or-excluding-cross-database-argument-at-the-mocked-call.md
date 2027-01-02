---
title: "A mocked call reads a limited or excluding cross-database association at the call"
status: in-progress
updated: 2027-01-02
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12197
claim: "2027-01-02T00:55:29Z"
assignee: "a-mocked-call-reads-every-preload-of-its-argument-at-the-call"
blocked-by: null
closed-reason: null
---

## Context

`assertCalledWith` reads the rows of a `disable_joins` association over two databases at the call, each step under its own pool's lock, and filters them in memory (`filterAtCall`, `packages/activesupport/lib/testing/method-call-assertions.ts`, from trails#12185). `isFilterable` excludes some relations: those with `limit`, `offset`, `group`, `select` or an eager load chained on, and those with negated ids (`DeferredIdsNotIn`, from `excluding`). They are read without a lock, so the comparison can see a change that the block makes after the call.

In Ruby the query runs inside the call: `Relation#==` calls `records` (`activerecord/lib/active_record/relation.rb:1288`, `:1207`), and `DisableJoinsAssociationScope#last_scope_chain` plucks the ids of each step in line (`activerecord/lib/active_record/associations/disable_joins_association_scope.rb:22-34`). So every such relation is compared with the rows of the call.

Converged shape: these relations are read at the call too, with the same lock rule as `filterAtCall`. Negated ids are the inverse filter on the same rows. `limit` and `offset` apply after the filter, in the order of the query.

## Acceptance criteria

- A mocked call with a two-database `disable_joins` association that has `limit` or `offset` chained on, or `excluding` chained on or in its scope, is compared with the rows at the call, where the block deletes one of them.
- The same holds with `group`, `select` and an eager load.
- No lock of one pool is held while another pool is waited for.
- Tests on canonical models cover each and fail on the old code.
