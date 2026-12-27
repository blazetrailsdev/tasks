---
title: "trails-tsc types a state machine's class methods and scopes"
status: in-progress
updated: 2026-12-27
rfc: "0432-state-machines-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11941
claim: "2026-12-27T15:28:58Z"
assignee: "state-machines-class-method-type-generator"
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc` writes a model's `StateMachineMethods` line, which covers instance members only
(`stateMachineHeritage` in `packages/activerecord-cli/lib/type-virtualization/synthesize.ts`).
A machine also defines class methods, and a model still has no types for them:

- `humanStateName` and `humanStateEventName`. `StateMachineClassMethods`
  (`packages/state-machines/lib/state-machine-methods.ts`) already types these.
- The scopes `withState`, `withStates`, `withoutState` and `withoutStates`, built by `defineScopes`
  in `packages/state-machines/lib/machine/scoping.ts` from the machine's name and its `plural`
  option. The gem defines them in
  `vendor/state-machines/v0.306.0/lib/state_machines/machine/scoping.rb`. No type covers them.

`enum` and `scope` calls already get `declare static` lines and `RelationScopes` entries
(`scopeLine` in `synthesize.ts`).

## Acceptance criteria

- [ ] A model with a machine gets typed `humanStateName` and `humanStateEventName`, named after the machine.
- [ ] The four scopes are typed on the class and on a relation, take the machine's state names, and honour `plural`.
- [ ] A class member the model declares itself is not declared again.
