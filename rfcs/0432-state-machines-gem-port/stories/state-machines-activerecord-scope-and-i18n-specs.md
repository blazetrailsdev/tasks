---
title: "Active Record: scopes, inheritance and translations"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-activerecord
packages: ["state-machines-activerecord"]
deps: ["state-machines-activerecord-direct-assignment"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:28Z"
assignee: "state-machines-activerecord-scope-and-i18n-specs"
blocked-by: null
closed-reason: null
---

## Context

Scopes on joined tables and subclasses, machines declared on an abstract class, and translated names. One test puts
`directAssignment: "deny"` on an abstract class.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-activerecord/v0.305.0/test/`:

- `machine_with_abstract_owner_class_test.rb` (88 lines, 10 tests)
- `machine_with_complex_pluralization_scopes_test.rb` (13 lines, 2 tests)
- `machine_with_default_scope_test.rb` (15 lines, 1 test)
- `machine_with_scopes_and_joins_test.rb` (32 lines, 2 tests)
- `machine_with_scopes_and_owner_subclass_test.rb` (21 lines, 2 tests)
- `machine_with_internationalization_test.rb` (130 lines, 14 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
