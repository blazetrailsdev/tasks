---
title: "ar-shared-fork-leaked-transaction-writers"
status: in-progress
updated: 2026-12-01
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10973
claim: "2026-12-01T17:52:41Z"
assignee: "ar-shared-fork-leaked-transaction-writers"
blocked-by: null
closed-reason: null
---

## Context

trails#10919 rolls back transactions a prior file leaves open on a pool's active connection at shared-fork re-entry (`packages/activerecord/test/support/test-setup-dy.ts`), and emits `::warning title=AR leaked transaction::<file> left N open transaction(s) on <pool>`. On PostgreSQL that leak made `transaction-isolation.test.ts` raise "cannot set transaction isolation in a nested transaction" (CI run 45889204650, job 140151017861). The writer is still unidentified.

## Acceptance criteria

- Collect the `AR leaked transaction` annotations from `main` CI runs (SQLite, PostgreSQL, MariaDB).
- Fix each named file so it ends with no open transaction (fix the writer, not the sweep).
- Once a week of `main` runs shows zero annotations, make the re-entry sweep throw instead of rolling back.
