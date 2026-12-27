---
title: "State, Event, Transition and the machine store"
status: draft
updated: 2026-12-27
rfc: "0000-aasm-gem-port"
cluster: aasm-core
packages: ["aasm"]
deps: ["aasm-invokers"]
deps-rfc: []
est-loc: 460
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The objects a machine is made of. Their upstream specs need a whole model, so they are in
`aasm-state-and-transition-specs` and `aasm-event-specs`.

- **Store key.** Upstream keys the store by the class's name. Two JS classes can share a name,
  and a bundler can rename them, so the port keys it by the class.
- **Subclasses.** Upstream clones the parent's machine in `inherited`. JS has no such hook, so
  the clone is made when the subclass is first asked for its machine
  (`docs/porting/class-model.md`, "`inherited` is deferred to own-property memo guards").
- **`@valid_transitions`** is keyed by `object_id` and keeps an entry for every record whose
  event was fired without `!`: 100 records left 100 entries. The port uses a `WeakMap`.
- `catch :halt_aasm_chain` uses `kernelCatch`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/lib/aasm/core/`:

- `state.rb` (75 lines)
- `event.rb` (136 lines)
- `transition.rb` (63 lines)

`vendor/aasm/v6.0.0/lib/aasm/`:

- `state_machine.rb` (39 lines)
- `state_machine_store.rb` (62 lines)

## Acceptance criteria

- [ ] Trails-only: changing a cloned machine's states, events, options or global callbacks leaves the original as it was.
- [ ] Trails-only: two classes with the same name have separate machines.
- [ ] Trails-only: a state's callbacks stop at `kernelThrow(":halt_aasm_chain")`, whether they are async or not.
