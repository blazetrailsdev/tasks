---
title: "Active Record: transaction, afterCommit and callback specs"
status: draft
updated: 2026-12-27
rfc: "0000-aasm-gem-port"
cluster: aasm-activerecord
packages: ["aasm"]
deps: ["aasm-activerecord-persistence"]
deps-rfc: []
est-loc: 610
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The rest of the spec: transactions, `afterCommit`, the transaction callbacks, `timestamps` and
`runWithoutValidationBang()`.

`afterCommit` uses the model's `currentTransaction().afterCommit` in place of the
`after_commit_everywhere` gem (RFC § 7). Upstream runs its suite with that gem installed, so
the specs expect the same timing. The branch for an app without the gem is not ported.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/spec/unit/persistence/`:

- `active_record_persistence_spec.rb` (lines 506 to the end, 275 lines, 28 tests)

`vendor/aasm/v6.0.0/spec/models/active_record/`:

- `transactor.rb` (87 lines)
- `validator.rb` (105 lines)
- `worker.rb` (2 lines)
- `work.rb` (3 lines)
- `active_record_callback.rb` (75 lines)
- `basic_active_record_two_state_machines_example.rb` (21 lines)
- `readme_job.rb` (17 lines)
- `timestamp_example.rb` (13 lines)
- `instance_level_skip_validation_example.rb` (15 lines)

## Acceptance criteria

- [ ] An `afterCommit` callback inside an outer transaction runs once, after the outer commit, and does not run if that rolls back.
- [ ] The replaced call has a `PERMANENT` receipt in `packages/aasm/CLAUDE.md`.
- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
