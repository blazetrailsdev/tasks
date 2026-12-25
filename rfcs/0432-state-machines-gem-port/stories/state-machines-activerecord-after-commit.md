---
title: "Active Record: after_transition with after_commit"
status: draft
updated: 2026-12-24
rfc: "0432-state-machines-gem-port"
cluster: state-machines-activerecord
packages: ["state-machines-activerecord"]
deps: ["state-machines-activerecord-base"]
deps-rfc: []
est-loc: 280
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`afterTransition({ afterCommit: true }, …)` runs the callback once the outermost transaction
commits, through `Base.currentTransaction().afterCommit`
(`packages/activerecord/lib/transaction.ts:13`). An error in it goes to
`ActiveSupport.errorReporter` and does not reach the caller.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-activerecord/v0.305.0/test/`:

- `machine_with_after_commit_transition_callbacks_test.rb` (245 lines, 21 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes on SQLite, PostgreSQL and MariaDB.
- [ ] An async callback is awaited before the commit resolves, and its rejection is reported, not dropped.
