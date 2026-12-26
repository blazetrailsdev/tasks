---
title: "Active Record: direct assignment specs"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-activerecord
packages: ["state-machines-activerecord"]
deps: ["state-machines-activerecord-integer-columns"]
deps-rfc: []
est-loc: 530
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:35Z"
assignee: "state-machines-activerecord-direct-assignment-specs"
blocked-by: null
closed-reason: null
---

## Context

Every way to write a column, each allowed or refused, including on an integer column.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-activerecord/v0.305.0/test/`:

- `machine_with_direct_state_assignment_test.rb` (531 lines, 64 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
