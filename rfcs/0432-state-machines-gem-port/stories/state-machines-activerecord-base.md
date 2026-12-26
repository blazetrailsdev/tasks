---
title: "The Active Record integration: save, transactions and scopes"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-activerecord
packages: ["state-machines-activerecord"]
deps: ["state-machines-activemodel-integration"]
deps-rfc: []
est-loc: 800
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:14Z"
assignee: "state-machines-activerecord-base"
blocked-by: null
closed-reason: null
---

## Context

`active_record.rb` is one 436-line file. This story ports the parts every model uses: the
save hook, the transaction, the scopes, and setting a state on a loaded row. Later stories
fill in integer columns, enums, `after_commit` and direct assignment, in the same file.

- `around_save` wraps `save` and `saveBang`, and `changedForAutosave` is true while an event
  is queued.
- `Vehicle.withState(null)` answers every row.
- Test models are built on tables the test creates, as upstream does.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-activerecord/v0.305.0/lib/`:

- `state_machines-activerecord.rb` (5 lines)

`vendor/state-machines-activerecord/v0.305.0/lib/state_machines/integrations/`:

- `active_record.rb` (436 lines)

`vendor/state-machines-activerecord/v0.305.0/lib/state_machines/integrations/active_record/`:

- `locale.rb` (11 lines)
- `version.rb` (7 lines)

`vendor/state-machines-activerecord/v0.305.0/test/`:

- `test_helper.rb` (62 lines)
- `integration_test.rb` (31 lines, 7 tests)
- `machine_by_default_test.rb` (13 lines, 2 tests)
- `machine_multiple_test.rb` (15 lines, 1 test)
- `machine_with_scopes_test.rb` (85 lines, 16 tests)
- `machine_with_transactions_test.rb` (21 lines, 2 tests)
- `machine_without_transactions_test.rb` (21 lines, 2 tests)

`vendor/state-machines-activerecord/v0.305.0/test/files/models/`:

- `post.rb` (11 lines)

## Acceptance criteria

- [ ] The package exists, is published and parity-enrolled, and is in `SUITES` in `scripts/ci/sql-lanes.mjs`.
- [ ] A refused or failed transition rolls back everything its callbacks wrote.
- [ ] What later stories add is listed in the pull request, each with its story.
- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
