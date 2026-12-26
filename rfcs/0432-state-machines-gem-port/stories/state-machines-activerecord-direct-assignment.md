---
title: "Active Record: denying direct state assignment, and force_state!"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-activerecord
packages: ["state-machines-activerecord"]
deps: ["state-machines-activerecord-base"]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:33Z"
assignee: "state-machines-activerecord-direct-assignment"
blocked-by: null
closed-reason: null
---

## Context

With `directAssignment: "deny"`, only an event may change the state. `StateGuard` prepends
modules over `writeAttribute`, `_writeAttribute`, `becomes`, `reload`, `initializeDup`,
`changesApplied` and the persistence methods, and a `WriterGuard` module over each writer.

An aliased attribute must be guarded too, including an alias declared after the machine, or
on a subclass. JS has no `inherited` hook, so subclasses follow the own-property rule in
`docs/porting/class-model.md`.

The suite's largest file is the next story.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-activerecord/v0.305.0/lib/state_machines/integrations/active_record/`:

- `state_guard.rb` (243 lines)
- `errors.rb` (35 lines)
- `force_state.rb` (24 lines)

`vendor/state-machines-activerecord/v0.305.0/test/`:

- `machine_with_direct_assignment_option_test.rb` (98 lines, 13 tests)
- `machine_with_force_state_test.rb` (97 lines, 11 tests)

## Acceptance criteria

- [ ] `forceStateBang` saves without running transition callbacks, and raises while an event is queued.
- [ ] A write in progress is authorized only for that one write, and stays so if the save it belongs to is awaiting something else.
- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
