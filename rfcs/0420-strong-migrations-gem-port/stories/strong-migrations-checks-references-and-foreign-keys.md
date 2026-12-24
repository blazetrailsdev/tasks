---
title: "Check references and foreign keys"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-checks
packages: ["strong-migrations"]
deps:
  ["strong-migrations-mysql-and-mariadb-adapters", "migration-option-types-for-strong-migrations"]
deps-rfc: []
est-loc: 750
priority: null
pr: trails#11811
claim: "2026-12-24T18:28:47Z"
assignee: "strong-migrations-checks-references-and-foreign-keys"
blocked-by: null
---

## Context

Upstream: `check_add_reference` (`checks.rb:166-248`), `check_add_foreign_key`
(`:116-136`), `check_change_foreign_key` (`:273-279`), `check_validate_foreign_key`
(`:508-514`), and their four test files. Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

## Acceptance criteria

- [ ] The four checks are ported.
- [ ] Ported: `add_reference_test.rb` without its 5 `auto_analyze` cases (18 of 23), `add_foreign_key_test.rb` (5), `validate_foreign_key_test.rb` (2), `change_foreign_key_test.rb` (1, skips below Active Record 8.2).
- [ ] The `addReference`, `addForeignKey` and `addForeignKeyMysql` samples pass the type-check-and-run test on their databases.
