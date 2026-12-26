---
title: "Active Record: a Rails enum on the same column"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-activerecord
packages: ["state-machines-activerecord"]
deps: ["state-machines-activerecord-integer-columns", "state-machines-test-helper"]
deps-rfc: []
est-loc: 490
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:21Z"
assignee: "state-machines-activerecord-enums"
blocked-by: null
closed-reason: null
---

## Context

When the column already has an `enum`, both define `isParked`. The integration keeps the
enum's methods and adds its own with a prefix.

Upstream tells an enum's method apart by its `source_location`, and learns which column it
reads by calling it on a fake record. JS has neither, so the port works from the class's
`definedEnums` and the names `enum` generates (`packages/activerecord/lib/enum.ts:156-173`).

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-activerecord/v0.305.0/test/`:

- `machine_with_enum_integration_test.rb` (215 lines, 18 tests)
- `machine_with_enum_predicate_conflicts_test.rb` (83 lines, 8 tests)
- `machine_with_conflicting_predicate_test.rb` (15 lines, 1 test)
- `machine_with_conflicting_state_name_test.rb` (23 lines, 2 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
- [ ] The replacement for `source_location` is written up in `packages/state-machines-activerecord/CLAUDE.md`, and still tells apart two enums on one model that share a value name.
