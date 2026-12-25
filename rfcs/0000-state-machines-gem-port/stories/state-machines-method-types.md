---
title: "StateMachineMethods: a type for the generated methods"
status: draft
updated: 2026-12-24
rfc: "0000-state-machines-gem-port"
cluster: state-machines-core
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 220
priority: null
pr: null
claim: null
assignee: null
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
