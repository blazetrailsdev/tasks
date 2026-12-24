---
title: "safeByDefault for changeColumnNull, with the batched backfill"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-safe
packages: ["strong-migrations"]
deps: ["strong-migrations-safe-by-default-indexes-and-constraints"]
deps-rfc: []
est-loc: 260
priority: null
pr: trails#11811
claim: "2026-12-24T18:29:30Z"
assignee: "strong-migrations-safe-by-default-change-column-null"
blocked-by: null
---

## Context

RFC § Design 6. Upstream: `safe_methods.rb:77-133` and
`test/safe_by_default_test.rb:221-290`. Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

`inBatches` is at `packages/activerecord/lib/relation/batches.ts:122`. The anonymous model
overrides `to_s` so that it can hold a connection.

## Acceptance criteria

- [ ] The rewrite is ported: backfill in batches of 10,000, add the constraint unvalidated, validate it, set `NOT NULL`, drop the constraint.
- [ ] The 7 `change_column_null` cases of `safe_by_default_test.rb` pass on PostgreSQL.
- [ ] A test counts the update statements for a table larger than one batch, and checks that they run outside a transaction.
