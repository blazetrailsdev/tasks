---
title: "Active Record: transaction, afterCommit and callback specs"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-activerecord
packages: ["aasm"]
deps: ["aasm-activerecord-scope-and-save-specs"]
deps-rfc: []
est-loc: 420
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:41Z"
assignee: "aasm-activerecord-transaction-specs"
blocked-by: null
closed-reason: null
---

## Context

The rest of the spec: transactions, `afterCommit`, the transaction callbacks, `timestamps` and
`runWithoutValidationBang()`. `Transactor`, `Validator`, `Worker` and `InvalidPersistor` come from
`aasm-activerecord-scope-and-save-specs`.

`afterCommit` uses the model's `currentTransaction().afterCommit` in place of the
`after_commit_everywhere` gem (RFC § 7). Upstream runs its suite with that gem installed, so
the specs expect the same timing. The branch for an app without the gem is not ported.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/spec/unit/persistence/`:

- `active_record_persistence_spec.rb` (lines 506 to the end, 275 lines, 28 tests)

`vendor/aasm/v6.0.0/spec/models/active_record/`:

- `active_record_callback.rb` (75 lines)
- `basic_active_record_two_state_machines_example.rb` (21 lines)
- `readme_job.rb` (17 lines)
- `timestamp_example.rb` (13 lines)
- `instance_level_skip_validation_example.rb` (15 lines)

## Acceptance criteria

- [ ] An `afterCommit` callback inside an outer transaction runs once, after the outer commit, and does not run if that rolls back.
- [ ] The replaced call has a `PERMANENT` receipt in `packages/aasm/CLAUDE.md`.
- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
