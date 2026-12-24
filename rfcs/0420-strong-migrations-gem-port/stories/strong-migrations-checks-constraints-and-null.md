---
title: "Check constraints and changeColumnNull"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-checks
packages: ["strong-migrations"]
deps: ["strong-migrations-mysql-and-mariadb-adapters", "migration-forwarders-for-strong-migrations"]
deps-rfc: []
est-loc: 750
priority: null
pr: trails#11811
claim: "2026-12-24T18:28:41Z"
assignee: "strong-migrations-checks-constraints-and-null"
blocked-by: null
---

## Context

Upstream: `checks.rb` for check (6-28), exclusion (96-114) and unique (250-263)
constraints, `check_change_check_constraint` (265-271), `check_change_column_null`
(345-399), `check_validate_check_constraint` (502-506), and their six test files. Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

`checkConstraintOptions` is at
`packages/activerecord/lib/connection-adapters/abstract/schema-statements.ts:1076`. The
options of `addUniqueConstraint` and `removeCheckConstraint` are the third argument
(`packages/activerecord/lib/migration.ts:721`, `:614`).

## Acceptance criteria

- [ ] The six checks are ported.
- [ ] Ported: `add_check_constraint` (6), `add_exclusion_constraint` (2), `add_unique_constraint` (3), `validate_check_constraint` (2), `change_check_constraint` (1, skips below Active Record 8.2), `change_column_null` (8).
- [ ] The `addCheckConstraint`, `addUniqueConstraint`, `changeColumnNull` and `changeColumnNullPostgresql` samples pass the type-check-and-run test.
