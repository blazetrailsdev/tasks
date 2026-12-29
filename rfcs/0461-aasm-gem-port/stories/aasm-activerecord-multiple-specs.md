---
title: "Active Record: specs for named machines"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-activerecord
packages: ["aasm"]
deps: ["aasm-activerecord-transaction-specs", "aasm-guard-and-complex-specs"]
deps-rfc: []
est-loc: 520
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:41Z"
assignee: "aasm-activerecord-multiple-specs"
blocked-by: null
closed-reason: null
---

## Context

The same behaviour on models with named machines. Most of their models are in
files that earlier Active Record stories port. It also adds the Active Record case that
`aasm-guard-and-complex-specs` left out of `guard_spec.rb`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/spec/unit/persistence/`:

- `active_record_persistence_multiple_spec.rb` (479 lines, 51 tests)

`vendor/aasm/v6.0.0/spec/models/active_record/`:

- `complex_active_record_example.rb` (31 lines)
- `namespaced.rb` (13 lines)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
