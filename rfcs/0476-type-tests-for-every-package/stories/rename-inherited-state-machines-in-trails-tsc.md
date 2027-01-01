---
title: "trails-tsc names what a model inherits without state machines"
status: done
updated: 2027-01-01
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: ["activerecord-cli"]
deps:
  - state-machines-registers-its-macro-with-trails-tsc
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12148
claim: "2027-01-01T01:28:59Z"
assignee: "rename-inherited-state-machines-in-trails-tsc"
blocked-by: null
closed-reason: null
---

## Context

`state-machines-registers-its-macro-with-trails-tsc` moved the `stateMachine` macro out of `trails-tsc`. What is left in `packages/activerecord-cli/lib/type-virtualization/state-machines.ts` has nothing to do with state machines: it collects what a model inherits from its superclasses' files (macro calls, static members, reflections, skip lists, included calls). Its names still say otherwise: `InheritedStateMachines`, `inheritStateMachines`, `inheritedStateMachines` and `stateMachineClasses` there, the `inheritedStateMachines` option in `walker.ts`, `synthesize.ts`, `virtualize.ts` and `tsc-wrapper/ar-models-plugin.ts`, and `stateMachines` / `stateMachinesKey` in `ts-plugin.ts`.

It was left out to keep that PR reviewable. It is one mechanical rename.

## Acceptance criteria

- The file, its exports and the options that carry them are named for what a model inherits, and no name under `packages/activerecord-cli/lib` mentions state machines.
- No generated output changes.
