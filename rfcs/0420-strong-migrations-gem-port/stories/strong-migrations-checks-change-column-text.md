---
title: "Check changeColumn: text types, constraints and NOT NULL"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-checks
packages: ["strong-migrations"]
deps: ["strong-migrations-code-samples"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11811
claim: "2026-12-24T18:28:38Z"
assignee: "strong-migrations-checks-change-column-text"
blocked-by: null
---

## Context

Upstream: `check_change_column` (`checks.rb:281-331`), the text arms of
`change_type_safe?` (`adapters/postgresql_adapter.rb:53-133`), and
`test/change_column_test.rb` lines 4-100 and 198-242. Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

## Acceptance criteria

- [ ] `checkChangeColumn` is ported, and `changeTypeSafe` handles `string`, `text` and `citext`.
- [ ] Every other type change on PostgreSQL is still stopped, and a test says so.
- [ ] Ported: the 19 text cases, `constraint`, `other_constraints`, `with_not_null`, `missing_table`, and the 4 algorithm and lock cases, which skip below Active Record 8.2 (27 of 45).
- [ ] The `changeColumnConstraint` sample passes the type-check-and-run test.
