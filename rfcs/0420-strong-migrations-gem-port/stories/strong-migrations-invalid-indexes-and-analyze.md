---
title: "removeInvalidIndexes and autoAnalyze"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-timeouts
packages: ["strong-migrations"]
deps:
  [
    "strong-migrations-timeouts-and-retries",
    "strong-migrations-checks-references-and-foreign-keys",
    "pg-error-classes-for-strong-migrations",
  ]
deps-rfc: []
est-loc: 330
priority: null
pr: trails#11811
claim: "2026-12-24T18:29:09Z"
assignee: "strong-migrations-invalid-indexes-and-analyze"
blocked-by: null
---

## Context

Upstream: `adds_index?` and `remove_invalid_index_if_needed` (`checker.rb:274-306`), the
analyze step in `perform` (`:36-127`), and the matching tests. Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

## Acceptance criteria

- [ ] Both settings are ported.
- [ ] Ported: `auto_analyze`, `auto_analyze_false`, `remove_invalid_indexes` and `remove_invalid_indexes_expression` from `add_index_test.rb` (4), the 5 `auto_analyze` cases of `add_reference_test.rb`, and `lock_timeout_retries_add_index_remove_invalid_indexes` (1).
- [ ] A valid index of the same name is never removed: adding it again raises with a `PG.DuplicateTable` cause.
