---
title: "App parity counts and scaffolds the states and events of an aasm block"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: scaffold
packages: ["app-parity"]
deps: ["aasm-callbacks-are-not-model-macros"]
deps-rfc: []
est-loc: 100
priority: null
pr: trails#12186
claim: "2027-01-01T21:59:04Z"
assignee: "aasm-callbacks-are-not-model-macros"
blocked-by: null
closed-reason: null
---

## Context

`trails-parity scaffold` writes `include(this, AASM)` for a model and nothing for its
`aasm do … end` block: no states, no events, no transitions and no `TODO`. The report does
not count them either, so a port can reach 100% without its state machine. trails ports the
DSL in `@blazetrails/aasm`, and every call in the block has one form there.

## Acceptance criteria

- [ ] The states and events of an `aasm` block are items of the model's level, each matched
      with the call of the same name inside `this.aasm(…)` in the port.
- [ ] `scaffold` writes the block: its options, states, events, transitions and callbacks. A
      lambda throws `NotImplementedError` with its Ruby line, as a macro's does.
- [ ] A second machine, `aasm(:name)`, is written and scored apart from the first.
- [ ] The scaffolded model type-checks with trails-tsc.
- [ ] The PR states the change in the score on writebook.
