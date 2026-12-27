---
title: "Callback order specs"
status: draft
updated: 2026-12-27
rfc: "0000-aasm-gem-port"
cluster: aasm-core-specs
packages: ["aasm"]
deps: ["aasm-event-specs"]
deps-rfc: []
est-loc: 750
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The order of every callback in the lifecycle, with and without arguments. `Foo` comes from
`aasm-event-specs`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/spec/unit/`:

- `callbacks_spec.rb` (447 lines, 32 tests)

`vendor/aasm/v6.0.0/spec/models/callbacks/`:

- `basic.rb` (81 lines)
- `guard_within_block.rb` (57 lines)
- `multiple_transitions_transition_guard.rb` (55 lines)
- `private_method.rb` (34 lines)
- `with_args.rb` (50 lines)
- `with_state_arg.rb` (22 lines)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes.
