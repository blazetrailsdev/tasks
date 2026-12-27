---
title: "The playground types a state machine reopened across files"
status: draft
updated: 2026-12-27
rfc: "0368-website"
cluster: null
packages: ["website"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc` and the editor plugin type a machine reopened in another file (trails#11941): they pass `inheritedStateMachines` to `virtualize` (`packages/activerecord-cli/lib/type-virtualization/virtualize.ts:227`), built by `inheritedStateMachines` and `stateMachineClasses` (`packages/activerecord-cli/lib/type-virtualization/state-machines.ts:71`) from the `superKeys` of `collectImportedBaseDescendants`.

The playground calls `virtualize` itself, in `virtualizeModels` (`packages/website/playground/src/host/type-check.ts:192`), and passes only `isModelClass`, `prependImports` and `schemaColumnsByTable`. A nameless `stateMachine` call in a subclass whose parent is in another file is therefore typed there as a new machine named `state`, where the gem copies the superclass's machine (`vendor/state-machines/v0.306.0/lib/state_machines/machine/class_methods.rb`, `find_or_create`).

## Acceptance criteria

- [ ] `virtualizeModels` passes `inheritedStateMachines`, and its cache `context` changes when a parent's machine does.
- [ ] The playground's type check gives a subclass that reopens a machine across files the types `trails-tsc` gives it, with a test.
