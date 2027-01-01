---
title: "trails-tsc types the association auditTrail adds"
status: in-progress
updated: 2027-01-01
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: ["state-machines-audit-trail", "activerecord-cli"]
deps: ["state-machines-registers-its-macro-with-trails-tsc"]
deps-rfc: []
est-loc: 100
priority: null
pr: trails#12153
claim: "2027-01-01T03:51:35Z"
assignee: "state-machines-audit-trail-types-its-association"
blocked-by: null
closed-reason: null
---

## Context

`machine.auditTrail({ transitionClass, as })` inside a `stateMachine` block adds a `hasMany` to the model whose name comes from the transition class (`packages/state-machines-audit-trail/lib/audit-trail/backend/active-record.ts:44-54`; `vendor/state-machines-audit-trail/v4.1.0/lib/state_machines/audit_trail/backend/active_record.rb:36`). `trails-tsc` does not type that association: `packages/activerecord-cli/lib/type-virtualization/walker.ts:1860` reads only the states and events of the block. A model declares the member by hand.

The macro is a call inside another macro's block, so it follows `state-machines-registers-its-macro-with-trails-tsc`, which hands a registered function its block's calls.

## Acceptance criteria

- `state-machines-audit-trail` types the association `auditTrail` adds, under the name its literal `transitionClass` gives or the default transition class.
- A type test under `trails-tsc` reads the association, and a misspelled name is an error.
