---
title: "Inspection and initial state specs"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-core-specs
packages: ["aasm"]
deps: ["aasm-guard-and-complex-specs", "aasm-state-and-transition-specs", "aasm-event-specs"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:42Z"
assignee: "aasm-inspection-specs"
blocked-by: null
closed-reason: null
---

## Context

What a class and an instance can say about their machine: `states`, `events`,
`permittedTransitions`, `fromStatesForState` and `statesForSelect`. Some models come from the
three stories this depends on.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/spec/unit/`:

- `inspection_spec.rb` (124 lines, 15 tests)
- `inspection_multiple_spec.rb` (163 lines, 10 tests)
- `initial_state_spec.rb` (10 lines, 2 tests)
- `initial_state_multiple_spec.rb` (12 lines, 2 tests)

`vendor/aasm/v6.0.0/spec/models/`:

- `multi_transitioner.rb` (27 lines)
- `valid_state_name.rb` (20 lines)
- `initial_state_proc.rb` (24 lines)
- `no_initial_state.rb` (20 lines)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes.
