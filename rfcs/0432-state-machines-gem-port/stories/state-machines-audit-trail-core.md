---
title: "Audit trail: the machine option, the journal and the writer"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-audit-trail
packages: ["state-machines-audit-trail"]
deps: ["state-machines-activerecord-base", "state-machines-restore-transaction-state-dispatch"]
deps-rfc: []
est-loc: 610
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:45Z"
assignee: "state-machines-audit-trail-core"
blocked-by: null
closed-reason: null
---

## Context

Each transition is noted in a `Journal`, and written when the record is saved. Most of the
code handles a save that is rolled back and tried again: the row was lost, so it is written
once more, and never twice.

- The journal hangs on the record's `AttributeSet`, which Active Record swaps on `reload`,
  `freeze` and rollback. `Owner::Record` moves it along each time.
- `Save.around` pushes onto a stack kept on the record, across an `await`.
- `auditTrail({ class })` takes a class. Without it the name is built from the model and
  attribute, and looked up when a row is first written, because the transition model may not
  be loaded while the model's class body runs.
- A `context` method gets the transition only if it takes an argument. It may be async, and
  is awaited.

`backend_test.rb` needs the shared test models, so it is ported in
`state-machines-audit-trail-specs`. Until then the criteria below are shown by trails-only
tests on a small model.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-audit-trail/v4.1.0/lib/`:

- `state_machines-audit_trail.rb` (1 line)

`vendor/state-machines-audit-trail/v4.1.0/lib/state_machines/`:

- `audit_trail.rb` (18 lines)

`vendor/state-machines-audit-trail/v4.1.0/lib/state_machines/audit_trail/`:

- `version.rb` (5 lines)
- `backend.rb` (42 lines)
- `collection_guard.rb` (14 lines)
- `journal.rb` (117 lines)
- `owner.rb` (74 lines)
- `save.rb` (55 lines)
- `transition_auditing.rb` (44 lines)

`vendor/state-machines-audit-trail/v4.1.0/lib/state_machines/audit_trail/backend/`:

- `active_record.rb` (59 lines)

`vendor/state-machines-audit-trail/v4.1.0/test/lib/state_machines/`:

- `audit_trail_test.rb` (6 lines, 1 test)

`vendor/state-machines-audit-trail/v4.1.0/test/`:

- `test_helper.rb` (13 lines)

## Acceptance criteria

- [ ] The package exists, is published and parity-enrolled, and is in the SQL lanes.
- [ ] A row is written in the same transaction as the save, and a row that cannot be saved undoes the transition with `RecordNotAudited`.
- [ ] The initial state is recorded on create, unless `initial: false`.
- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
