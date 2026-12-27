---
title: "trails-tsc types a state machine reopened from a superclass in another file"
status: in-progress
updated: 2026-12-27
rfc: "0432-state-machines-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11941
claim: "2026-12-27T15:28:58Z"
assignee: "state-machines-class-method-type-generator"
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc` writes a model's `StateMachineMethods` line from its `stateMachine` calls (trails#11927). It looks for the parent's machine only among classes in the same file, so a subclass in its own file is typed against a guess.

At runtime the parent class is always known. `find_or_create` (`vendor/state-machines/v0.306.0/lib/state_machines/machine/class_methods.rb:26`) reopens `owner_class.state_machines[name]` when a name is given, and `owner_class.state_machines.values.first` when it is not (lines 31-33). The reopened machine keeps the parent's name, attribute and namespace.

In trails:

- `packages/activerecord-cli/lib/type-virtualization/synthesize.ts`, `stateMachinesOf`: a nameless call takes the first machine of `ancestors`, else the name from a hand-written line (`inheritedMachineName`), else `"state"`.
- `packages/activerecord-cli/lib/type-virtualization/virtualize.ts`, `buildInheritance`: `ancestors` holds same-file classes only. `modelSuperKeys` already maps a class to its superclass's file and name, and `ancestorKeys` in the same file follows it.

What goes wrong when `Car extends Vehicle` and `Vehicle` is in another file:

- `stateMachine((machine) => ...)` in `Car` is typed as a machine named `state`, though `Vehicle`'s first machine may be `status`.
- A named reopen loses the parent's `namespace` and `attribute`, so its generated names lack the prefix.
- The user has to write `Omit<StateMachineMethods<{ ... }>, keyof Vehicle>` by hand.

`packages/state-machines-activerecord/README.md` lists these as limits.

## Acceptance criteria

- A nameless `stateMachine` call in a subclass is typed as the superclass's first machine when the superclass is in another file, with a `trails-tsc` test in `packages/activerecord-cli/test/tsc-wrapper/cli.test.ts` that fails on the current code.
- A named reopen across files uses the parent's `namespace`, `attribute` and `action`, with a test.
- Both work through an intermediate class such as `ApplicationRecord`, and through a renamed import.
- Editing the parent's machine refreshes the subclass's types in watch mode and the editor plugin.
- `inheritedMachineName` and `skipsStateMachine` are deleted if nothing else needs them, and the two README limits on reopening across files are removed.
