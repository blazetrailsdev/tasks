---
title: "activerecord: call restoreTransactionRecordState through the record"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-audit-trail
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:42Z"
assignee: "state-machines-restore-transaction-state-dispatch"
blocked-by: null
closed-reason: null
---

## Context

Rails calls `restore_transaction_record_state` on `self`, so a module can wrap it. trails
calls the function directly (`packages/activerecord/lib/transactions.ts:275`,
`restoreTransactionRecordState.call(this, …)`), so an override on the model is never reached.
The audit trail overrides it (`lib/state_machines/audit_trail/owner.rb`).

It also overrides `createOrUpdate`, `forgetAttributeAssignments` and `reload`. The second is
already called on `this` (`packages/activemodel/lib/dirty.ts:44,81`).

## Acceptance criteria

- [ ] Rolling back a transaction reaches an override of `restoreTransactionRecordState` on the model, and its `super` runs the original.
- [ ] The same is shown by a test for `createOrUpdate` and `forgetAttributeAssignments`, or fixed if it fails.
