---
title: "Namespace, subclass, timestamp and custom base specs"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-core-specs
packages: ["aasm"]
deps: ["aasm-dsl-and-instance"]
deps-rfc: []
est-loc: 520
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:42Z"
assignee: "aasm-namespace-and-subclass-specs"
blocked-by: null
closed-reason: null
---

## Context

Several machines on one class, with and without `namespace`; subclasses that add to their
parent's machine; `timestamps`; and `withKlass`, which swaps in a subclass of `AASM::Base`.

`SubClass` changes the machine it inherited before adding any state, so it tests the late clone
in `aasm-machine`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/spec/unit/`:

- `namespaced_multiple_example_spec.rb` (68 lines, 5 tests)
- `collision_namespaced_example_spec.rb` (63 lines, 6 tests)
- `basic_two_state_machines_example_spec.rb` (8 lines, 1 test)
- `subclassing_spec.rb` (37 lines, 7 tests)
- `subclassing_multiple_spec.rb` (62 lines, 9 tests)
- `timestamps_spec.rb` (27 lines, 5 tests)
- `simple_custom_example_spec.rb` (31 lines, 4 tests)

`vendor/aasm/v6.0.0/spec/models/`:

- `namespaced_multiple_example.rb` (33 lines)
- `collision_namespaced_example.rb` (23 lines)
- `basic_two_state_machines_example.rb` (21 lines)
- `super_class.rb` (37 lines)
- `sub_class.rb` (25 lines)
- `sub_class_with_more_states.rb` (16 lines)
- `timestamps_example.rb` (15 lines)
- `timestamps_with_named_machine_example.rb` (10 lines)
- `simple_custom_example.rb` (42 lines)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes.
