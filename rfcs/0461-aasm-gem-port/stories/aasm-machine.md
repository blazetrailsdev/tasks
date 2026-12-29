---
title: "State, Event, Transition, the machine store and the localizer"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-core
packages: ["aasm"]
deps: ["aasm-invokers"]
deps-rfc: []
est-loc: 510
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:42Z"
assignee: "aasm-machine"
blocked-by: null
closed-reason: null
---

## Context

The objects a machine is made of. Their upstream specs need a whole model, so they are in
`aasm-state-and-transition-specs` and `aasm-event-specs`.

- **Store key.** Upstream keys the store by the class's name. Two JS classes can share a name,
  and a bundler can rename them, so the port keys it by the class.
- **Subclasses.** Upstream clones the parent's machine in `inherited`. trails runs that hook when
  a subclass is registered; for any other subclass the clone is made when it is first asked for
  its machine
  (`docs/porting/class-model.md`, "`inherited` is deferred to own-property memo guards").
- **`@valid_transitions`** is keyed by `object_id` and keeps an entry for every record whose
  event was fired without `!`: 100 records left 100 entries. The port uses a `WeakMap`.
- **`Localizer`** is here because `State#display_name` calls it, as `human_event_name` does in
  the next story. Upstream uses `I18n` for a state's name only if the app loaded it, so the port
  reads `TopLevel.I18n` and `i18n` stays an optional peer dependency. Its specs need an Active
  Record model, so they are in `aasm-localizer-specs`.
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
- `localizer.rb` (53 lines)

## Acceptance criteria

- [ ] Trails-only: changing a cloned machine's states, events or their options leaves the original as it was. The clone shares its parent's `config` and the global callback lists the parent already has, as the gem's shallow copy does (`state_machine.rb:22`).
- [ ] Trails-only: two classes with the same name have separate machines.
- [ ] Trails-only: without `i18n`, a state's name is its default display name. With it, a plain class that has a `modelName` gets the translated name.
- [ ] Trails-only: a state's callbacks stop at `kernelThrow(":halt_aasm_chain")`, whether they are async or not.
