---
title: "Check removeIndex, reverts, startAfter and checkDown"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-checks
packages: ["strong-migrations"]
deps:
  [
    "strong-migrations-mysql-and-mariadb-adapters",
    "migration-forwarders-for-strong-migrations",
    "migration-option-types-for-strong-migrations",
    "strong-migrations-checks-constraints-and-null",
    "strong-migrations-checks-add-column-and-default",
    "strong-migrations-checks-references-and-foreign-keys",
  ]
deps-rfc: []
est-loc: 620
priority: null
pr: trails#11811
claim: "2026-12-24T18:28:50Z"
assignee: "strong-migrations-checks-remove-index-and-reverts"
blocked-by: null
---

## Context

Upstream: `check_remove_index` (`checks.rb:459-480`), `check_rename_schema` and
`check_rename_enum_value` (`:486-496`), `version_safe?` and `safe?`
(`checker.rb:152-158`, `:219-221`), and `revert` (`migration.rb`). Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

`start_after_test.rb` needs `checkChangeColumnNull`, and the `check_down` and `revert` cases
reuse `AddColumnDefault` and `AddReferenceNoIndex`, so this follows those three stories.

Probed: running `change` downwards sends each statement through the hook twice, first
with `isReverting()` true and then as the inverse.

## Acceptance criteria

- [ ] The three checks are ported.
- [ ] Ported: `remove_index_test.rb` (7), `start_after_test.rb` (4), `check_down_test.rb` (7), and from `misc_test.rb` the 5 `revert` cases, `rename_schema` and `rename_enum_value` (7).
- [ ] The `removeIndex` and `renameEnumValue` samples pass the type-check-and-run test. The first runs with the `removeIndex` check enabled.
