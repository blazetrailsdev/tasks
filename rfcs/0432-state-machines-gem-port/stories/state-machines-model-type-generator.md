---
title: "trails-tsc writes the state machine types for a model"
status: in-progress
updated: 2026-12-27
rfc: "0432-state-machines-gem-port"
cluster: state-machines-activerecord
packages: ["activerecord-cli", "state-machines"]
deps: ["state-machines-method-types", "state-machines-activerecord-base"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11927
claim: "2026-12-27T04:38:31Z"
assignee: "state-machines-model-type-generator"
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc` already reads `enum`, `scope` and association calls in a model's static block and
declares what they generate (`packages/activerecord-cli/lib/type-virtualization/walker.ts`,
`synthesize.ts`). This adds `stateMachine`, so a model does not write the
`StateMachineMethods` line by hand (RFC § 6).

States also come from events: `{ parked: "idling" }` names two.

## Acceptance criteria

- [ ] State and event names are read from string literals inside the machine block, and the model gets the same members as the hand-written line.
- [ ] A name that is not a literal is skipped, and the model can still add the line itself.
- [ ] A model with its own `StateMachineMethods` line gets no duplicate.
