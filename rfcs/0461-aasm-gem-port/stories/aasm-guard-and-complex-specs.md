---
title: "Guard specs and the complex examples"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-core-specs
packages: ["aasm"]
deps: ["aasm-dsl-and-instance"]
deps-rfc: []
est-loc: 770
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:42Z"
assignee: "aasm-guard-and-complex-specs"
blocked-by: null
closed-reason: null
---

## Context

Guards on events and transitions, `if` and `unless`, and the larger example models.
`guard_spec.rb` has one case on an Active Record model, `ComplexActiveRecordExample`; that case
goes in `aasm-activerecord-multiple-specs`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/spec/unit/`:

- `guard_spec.rb` (69 lines, 13 tests)
- `guard_multiple_spec.rb` (47 lines, 10 tests)
- `guard_with_params_spec.rb` (11 lines, 2 tests)
- `guard_with_params_multiple_spec.rb` (8 lines, 1 test)
- `guard_arguments_check_spec.rb` (7 lines, 1 test)
- `guard_without_from_specified_spec.rb` (8 lines, 1 test)
- `multiple_transitions_that_differ_only_by_guard_spec.rb` (11 lines, 2 tests)
- `complex_example_spec.rb` (79 lines, 16 tests)
- `complex_multiple_example_spec.rb` (89 lines, 14 tests)
- `edge_cases_spec.rb` (12 lines, 2 tests)
- `simple_multiple_example_spec.rb` (79 lines, 6 tests)

`vendor/aasm/v6.0.0/spec/models/`:

- `guardian.rb` (49 lines)
- `guardian_multiple.rb` (41 lines)
- `guard_with_params.rb` (21 lines)
- `guard_with_params_multiple.rb` (16 lines)
- `guard_arguments_check.rb` (14 lines)
- `guardian_without_from_specified.rb` (14 lines)
- `multiple_transitions_that_differ_only_by_guard.rb` (24 lines)
- `complex_example.rb` (170 lines)

## Acceptance criteria

- [ ] Every test above, except that one case, is ported under its upstream name and passes.
