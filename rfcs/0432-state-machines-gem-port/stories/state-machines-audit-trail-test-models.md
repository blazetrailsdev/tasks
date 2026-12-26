---
title: "Audit trail: the test models and tables"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-audit-trail
packages: ["state-machines-audit-trail"]
deps: ["state-machines-audit-trail-core"]
deps-rfc: []
est-loc: 750
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:47Z"
assignee: "state-machines-audit-trail-test-models"
blocked-by: null
closed-reason: null
---

## Context

The models and tables the suite runs on.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-audit-trail/v4.1.0/test/helpers/`:

- `active_record.rb` (750 lines)

## Acceptance criteria

- [ ] Every model and table is ported and loads on SQLite, PostgreSQL and MariaDB.
