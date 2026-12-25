---
title: "Machine, its configuration and the integration registry"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core
packages: ["state-machines"]
deps: ["state-machines-transitions"]
deps-rfc: []
est-loc: 690
priority: null
pr: trails#11860
claim: "2026-12-25T19:02:59Z"
assignee: "state-machines-machine"
blocked-by: null
closed-reason: null
---

## Context

`Machine` is built from ten modules, ported with `include()` so each keeps its own file.

Ruby evaluates the block with `instance_eval`; the port passes the machine to it.

A subclass that reopens its parent's machine gets a copy (`find_or_create`), so `clone` must
copy the states, events and callbacks.

Class methods such as `renderer` and `default_messages` are per process.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/lib/state_machines/`:

- `machine.rb` (112 lines)
- `integrations.rb` (35 lines)

`vendor/state-machines/v0.306.0/lib/state_machines/machine/`:

- `class_methods.rb` (71 lines)
- `configuration.rb` (78 lines)
- `parsing.rb` (45 lines)
- `utilities.rb` (81 lines)
- `state_methods.rb` (61 lines)
- `event_methods.rb` (33 lines)
- `callbacks.rb` (36 lines)
- `integration.rb` (53 lines)
- `rendering.rb` (12 lines)

`vendor/state-machines/v0.306.0/lib/state_machines/integrations/`:

- `base.rb` (33 lines)

## Acceptance criteria

- [ ] All twelve files are ported and type-check.
- [ ] Declaring a machine on a subclass leaves the parent's machine unchanged.
- [ ] A dynamic `initial` that answers a promise raises, naming the machine.
