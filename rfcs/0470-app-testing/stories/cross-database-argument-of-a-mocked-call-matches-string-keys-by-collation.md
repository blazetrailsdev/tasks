---
title: "A cross-database argument of a mocked call matches string keys by the column's collation"
status: in-progress
updated: 2027-01-02
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12197
claim: "2027-01-02T00:55:29Z"
assignee: "a-mocked-call-reads-every-preload-of-its-argument-at-the-call"
blocked-by: null
closed-reason: null
---

## Context

For a `disable_joins` association over two databases, a mocked call reads each step's rows at the call and matches their keys in memory (`filterAtCall`, `packages/activesupport/lib/testing/method-call-assertions.ts:161`, from trails#12185). It casts both sides with the attribute's type and compares them with a ruby-compat `Set`, so a string key is matched case-sensitively.

In Ruby the database does the match: `DisableJoinsAssociationScope#last_scope_chain` plucks the ids and the next step runs `WHERE key IN (...)` (`activerecord/lib/active_record/associations/disable_joins_association_scope.rb:22-34`). With a case-insensitive collation, MySQL's default, `"ABC"` matches `"abc"`. There the mocked call leaves out rows that the association's own query returns.

Converged shape: a key column for which the database does not compare as the cast value does is matched by the database. Integer and uuid keys stay in memory. A string key is filtered in memory only where its column's collation is case-sensitive (`Column#case_sensitive?`, `activerecord/lib/active_record/connection_adapters/mysql/column.rb:13-15`).

## Acceptance criteria

- On MariaDB, a mocked call with a two-database `disable_joins` association whose string keys differ only in case compares the same rows that `records` returns.
- The comparison with integer keys still uses the rows of the call.
- A test on canonical models covers the first point on the MariaDB lane and fails on the old code.
