---
title: "Audit trail: the backend specs"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-audit-trail
packages: ["state-machines-audit-trail"]
deps: ["state-machines-audit-trail-test-models"]
deps-rfc: []
est-loc: 930
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:50Z"
assignee: "state-machines-audit-trail-specs"
blocked-by: null
closed-reason: null
---

## Context

Nearly the whole suite is `active_record_test.rb`. It covers rollback, retry, savepoints, nested saves,
`dup`, `reload` and frozen records.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-audit-trail/v4.1.0/test/lib/state_machines/audit_trail/`:

- `backend_test.rb` (22 lines, 1 test)

`vendor/state-machines-audit-trail/v4.1.0/test/lib/state_machines/audit_trail/backend/`:

- `active_record_test.rb` (910 lines, 102 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
- [ ] Two saves of one record started with `Promise.all` leave one row for each transition that took place.
