---
title: "Generated methods, the action hook and MachineCollection"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core
packages: ["state-machines"]
deps: ["state-machines-machine"]
deps-rfc: []
est-loc: 660
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:02Z"
assignee: "state-machines-generated-helpers"
blocked-by: null
closed-reason: null
---

## Context

`define_helper` writes a method onto the owner class. Upstream uses an included module; the
port uses the "One owner: write-through" rule in `docs/porting/modules.md` with `rbSeatSuper`
(RFC § 6). The action hook that wraps `save` uses the same path.

`core_ext` adds `state_machine` to every Ruby class. trails does not patch
`Function.prototype`: a plain class calls `extend(Klass, MacroMethods)`, and the
integrations do it for models. It also calls `this.initializeStateMachines()` in its
constructor (RFC § 5).

A field such as `state = null` on a plain class runs before the constructor body, so it does
not overwrite the initial state.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/lib/state_machines/machine/`:

- `helper_generators.rb` (87 lines)
- `action_hooks.rb` (30 lines)
- `scoping.rb` (21 lines)

`vendor/state-machines/v0.306.0/lib/state_machines/`:

- `extensions.rb` (33 lines)
- `macro_methods.rb` (7 lines)
- `machine_collection.rb` (56 lines)
- `stdio_renderer.rb` (67 lines)

`vendor/state-machines/v0.306.0/lib/state_machines/core_ext/class/`:

- `state_machine.rb` (3 lines)

`vendor/state-machines/v0.306.0/test/unit/`:

- `stdio_renderer_test.rb` (166 lines, 14 tests)
- `helper_module_test.rb` (14 lines, 2 tests)

`vendor/state-machines/v0.306.0/test/unit/state_machine/`:

- `state_machine_by_default_test.rb` (10 lines, 1 test)
- `state_machine_test.rb` (16 lines, 2 tests)

## Acceptance criteria

- [ ] A class that defines its own `ignite` and calls `rbCallSuper(this, Vehicle.prototype.ignite)` reaches the generated one, as the write-through rule above seats it. So does a class whose own `save` does the same. A JS `super.ignite()` looks only at the parent class, so it cannot.
- [ ] State `first_gear` is stored as `first_gear` and answers `isFirstGear()`; event `shift_up` is `shiftUp()`.
- [ ] A generated name that would hide an existing method warns, as upstream does.
- [ ] A plain class with one machine works end to end: initial state, event, guard, callback.
- [ ] `package.json` and the README describe the public entry points.
- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
