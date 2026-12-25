---
title: "Audit trail: the test models and tables"
status: draft
updated: 2026-12-24
rfc: "0432-state-machines-gem-port"
cluster: state-machines-audit-trail
packages: ["state-machines-audit-trail"]
deps: ["state-machines-audit-trail-core"]
deps-rfc: []
est-loc: 750
priority: null
pr: null
claim: null
assignee: null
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
