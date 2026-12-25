---
title: "StateMachineMethods: a type for the generated methods"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 220
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:05Z"
assignee: "state-machines-method-types"
blocked-by: null
closed-reason: null
---

## Context

TypeScript cannot see methods whose names come from the machine. RFC § 6 has the shape: a
mapped type from the state and event names to every generated member.

Names follow the attribute: a machine on `status` has `statusName` and `fireStatusEvent`. A
`namespace` changes the event and predicate names (`igniteAlarm`, `isAlarmActive`). State and
event names keep their Ruby spelling (RFC § 2), so the type turns `first_gear` into
`isFirstGear`, by the same rule the runtime uses.

## Acceptance criteria

- [ ] `StateMachineMethods<{ name?, namespace?, state, event }>` covers every generated instance method, and a second type covers the class methods.
- [ ] A type test fails if a generated member is missing from the type: it compares the type's keys with the methods a real machine defined.
- [ ] `if (vehicle.canIgnite())` is a type error.
