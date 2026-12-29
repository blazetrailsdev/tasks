---
title: "Active Record: scopes, direct assignment and locking specs"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-activerecord
packages: ["aasm"]
deps: ["aasm-activerecord-persistence"]
deps-rfc: []
est-loc: 660
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:41Z"
assignee: "aasm-activerecord-scope-and-save-specs"
blocked-by: null
closed-reason: null
---

## Context

The middle of the spec: scopes, `noDirectAssignment`, conditional initial states, saving with and
without validation, and `requiresLock`. The transaction specs reuse several of these models.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/spec/unit/persistence/`:

- `active_record_persistence_spec.rb` (lines 304 to 505, 156 lines, 16 tests)

`vendor/aasm/v6.0.0/spec/models/active_record/`:

- `person.rb` (17 lines)
- `no_scope.rb` (20 lines)
- `no_direct_assignment.rb` (20 lines)
- `thief.rb` (20 lines)
- `invalid_persistor.rb` (28 lines)
- `silent_persistor.rb` (28 lines)
- `transactor.rb` (87 lines)
- `validator.rb` (105 lines)
- `worker.rb` (2 lines)
- `work.rb` (3 lines)
- `persisted_state.rb` (12 lines)
- `provided_and_persisted_state.rb` (21 lines)

`vendor/aasm/v6.0.0/spec/unit/`:

- `api_spec.rb` (84 lines, 14 tests)
- `abstract_class_spec.rb` (22 lines, 3 tests)

`vendor/aasm/v6.0.0/spec/models/`:

- `default_state.rb` (12 lines)
- `provided_state.rb` (21 lines)

## Acceptance criteria

- [ ] `requiresLock: "FOR UPDATE NOWAIT"` is tested on PostgreSQL and MariaDB with a real lock, not only a stub.
- [ ] Trails-only: two copies of one row fire the same event. Without `requiresLock` both succeed, as in Ruby; with it, the second is refused.
- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
