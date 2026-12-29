---
title: "State and transition specs"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-core-specs
packages: ["aasm"]
deps: ["aasm-dsl-and-instance"]
deps-rfc: []
est-loc: 540
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:42Z"
assignee: "aasm-state-and-transition-specs"
blocked-by: null
closed-reason: null
---

## Context

Specs for the objects in `aasm-machine`, which need the whole DSL to run.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/spec/unit/`:

- `state_spec.rb` (77 lines, 11 tests)
- `transition_spec.rb` (328 lines, 34 tests)
- `event_naming_spec.rb` (13 lines, 2 tests)
- `exception_spec.rb` (10 lines, 1 test)

`vendor/aasm/v6.0.0/spec/models/`:

- `conversation.rb` (70 lines)
- `silencer.rb` (18 lines)
- `sub_classing.rb` (2 lines)
- `state_machine_with_failed_event.rb` (17 lines)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes.
