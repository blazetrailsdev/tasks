---
title: "state-machines registers its macro with trails-tsc"
status: in-progress
updated: 2027-01-01
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: ["state-machines", "state-machines-activerecord", "activerecord-cli"]
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: trails#12141
claim: "2026-12-31T23:21:35Z"
assignee: "state-machines-registers-its-macro-with-trails-tsc"
blocked-by: null
closed-reason: null
---

## Context

A gem's model macro is typed by the module its package registers under `trails.modelMacros` (`packages/activerecord-cli/README.md:316`), as `packages/paper-trail/lib/model-macros.ts` and `packages/actiontext/lib/model-macros.ts` do. The `stateMachine` macro (`packages/state-machines/lib/macro-methods.ts:11`, and its Active Record scopes in `packages/state-machines-activerecord`) names a model's members from its arguments: the attribute, a predicate per state, an event method per event, and the scopes. It is still hard-coded in `trails-tsc`: `packages/activerecord-cli/lib/type-virtualization/walker.ts:1411` reads the call with `readStateMachineCall`, and `synthesize.ts:19-34` writes its members, including the machines a subclass inherits.

The states and events come from the calls in the macro's block, so the registered function needs the block's calls. `ModelMacro` hands a function argument over as `Symbol.for("@blazetrails/unknown-argument")` today. The `aasm` macro needs the same: `aasm-registers-its-macro-with-trails-tsc`.

## Acceptance criteria

- `state-machines` and `state-machines-activerecord` register the macro and `walker.ts` / `synthesize.ts` name no `stateMachine`.
- The members a model gets, inherited machines included, are unchanged: the state machine fixtures of `packages/activerecord-cli/test/type-virtualization` keep their output.
- Each package has a type test under `trails-tsc`: a state predicate and an event typed, a misspelled one an error.
