---
title: "State, StateCollection, NodeCollection and StateContext"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core
packages: ["state-machines"]
deps: ["state-machines-branch-and-callback"]
deps-rfc: []
est-loc: 410
priority: null
pr: trails#11860
claim: "2026-12-25T19:02:52Z"
assignee: "state-machines-states"
blocked-by: null
closed-reason: null
---

## Context

`StateContext` is a Ruby `Module` that the state block is evaluated in. `def` inside it
becomes `state.defineMethod(name, fn)`, and any other call is forwarded to the model with an
`if` condition added (`state_context.rb`, `method_missing`).

A method defined for one state calls the model's inherited method in another state, or raises
`NoMethodError` when there is none (`state.rb`, `context`).

Matching a value to a state is synchronous.

The specs need a `Machine` and are in the core-specs cluster.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/lib/state_machines/`:

- `node_collection.rb` (107 lines)
- `state_collection.rb` (33 lines)
- `state.rb` (174 lines)
- `state_context.rb` (40 lines)
- `helper_module.rb` (14 lines)

## Acceptance criteria

- [ ] `StateContext` is a Proxy with a row in `docs/method-missing-definers.md`. It does not answer `then`.
- [ ] The condition added to a forwarded call keeps the caller's own `if` and `unless`, sync or async.
- [ ] A state `if` matcher that answers a promise raises.
- [ ] The five files are ported and type-check.
