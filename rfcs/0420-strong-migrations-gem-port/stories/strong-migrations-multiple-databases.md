---
title: "Settings per database, and skipDatabase"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-app
packages: ["strong-migrations"]
deps:
  [
    "strong-migrations-checks-indexes-removals-and-renames",
    "strong-migrations-checks-add-column-and-default",
  ]
deps-rfc: []
est-loc: 140
priority: null
pr: trails#11811
claim: "2026-12-24T18:29:12Z"
assignee: "strong-migrations-multiple-databases"
blocked-by: null
---

## Context

Upstream: `db_config_name` and `skip?` (`checker.rb:156-158`, `:251-253`), `target_version`
(`adapters/abstract_adapter.rb:60-78`), and `test/multiple_databases_test.rb`. Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

trails migrates several databases one after another
(`packages/activerecord/lib/tasks/database-tasks.ts:644-668`).

## Acceptance criteria

- [ ] The 3 upstream cases pass. The missing-version error reads `StrongMigrations.targetVersion is not configured for "animals" database`.
- [ ] A test skips one database by name and shows that the other is still checked, in one process.
