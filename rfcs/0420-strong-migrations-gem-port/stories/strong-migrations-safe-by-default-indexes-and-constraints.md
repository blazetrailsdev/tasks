---
title: "safeByDefault for indexes, references, foreign keys and check constraints"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-safe
packages: ["strong-migrations"]
deps:
  [
    "strong-migrations-invalid-indexes-and-analyze",
    "strong-migrations-checks-constraints-and-null",
    "strong-migrations-checks-remove-index-and-reverts",
  ]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11811
claim: "2026-12-24T18:29:33Z"
assignee: "strong-migrations-safe-by-default-indexes-and-constraints"
blocked-by: null
---

## Context

RFC § Design 6. Upstream: `lib/strong_migrations/safe_methods.rb:1-75` and `:137-148`, the
`safe_by_default` arms in `checks.rb`, and `test/safe_by_default_test.rb:13-219`. Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

`disable_transaction` commits the migration's own transaction (RFC § Design 5).

## Acceptance criteria

- [ ] The safe rewrites for `addIndex`, `removeIndex`, `addReference`, `addForeignKey` and `addCheckConstraint` are ported, with their `throw :safe` arms.
- [ ] The 23 matching cases of `safe_by_default_test.rb` pass on PostgreSQL.
- [ ] A trails test fails a migration after `disableTransaction`, then checks that earlier statements stay, no version is recorded, `openTransactions()` is 0, and the next migration runs normally.
