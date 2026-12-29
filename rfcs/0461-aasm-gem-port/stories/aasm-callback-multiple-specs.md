---
title: "Callback order specs for a named machine"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-core-specs
packages: ["aasm"]
deps: ["aasm-event-specs"]
deps-rfc: []
est-loc: 560
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:41Z"
assignee: "aasm-callback-multiple-specs"
blocked-by: null
closed-reason: null
---

## Context

The same callbacks on a machine with a name.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/spec/unit/`:

- `callback_multiple_spec.rb` (247 lines, 20 tests)

`vendor/aasm/v6.0.0/spec/models/`:

- `foo_callback_multiple.rb` (37 lines)

`vendor/aasm/v6.0.0/spec/models/callbacks/`:

- `basic_multiple.rb` (61 lines)
- `guard_within_block_multiple.rb` (56 lines)
- `multiple_transitions_transition_guard_multiple.rb` (54 lines)
- `private_method_multiple.rb` (34 lines)
- `with_args_multiple.rb` (49 lines)
- `with_state_arg_multiple.rb` (20 lines)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes.
