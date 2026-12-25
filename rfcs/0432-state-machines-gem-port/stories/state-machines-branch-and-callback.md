---
title: "Branch and Callback"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core
packages: ["state-machines"]
deps: ["state-machines-eval-helpers"]
deps-rfc: []
est-loc: 890
priority: null
pr: trails#11860
claim: "2026-12-25T19:02:49Z"
assignee: "state-machines-branch-and-callback"
blocked-by: null
closed-reason: null
---

## Context

A `Branch` holds the from, to, event and guard conditions of one transition. A `Callback`
is a branch plus the methods to run. Matching a branch evaluates guards, so it is async
(RFC § 3); with `guard: false` there is nothing to wait for, but the return type stays the same.

`transition` takes `{ parked: "idling" }`, `{ from, to }` or a `Map`, and its conditions in a
second argument (RFC § 2).

The branch specs are a story of their own, because some need a `Machine`. So does one callback
spec, `callback_with_bound_method_identity_test.rb`, which is ported with them.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/lib/state_machines/`:

- `branch.rb` (136 lines)
- `callback.rb` (83 lines)

`vendor/state-machines/v0.306.0/test/unit/callback/`:

- `callback_by_default_test.rb` (20 lines, 4 tests)
- `callback_callables_test.rb` (53 lines, 9 tests)
- `callback_test.rb` (41 lines, 12 tests)
- `callback_with_application_bound_object_test.rb` (18 lines, 1 test)
- `callback_with_application_terminator_test.rb` (19 lines, 2 tests)
- `callback_with_arguments_test.rb` (11 lines, 1 test)
- `callback_with_around_type_and_arguments_test.rb` (31 lines, 3 tests)
- `callback_with_around_type_and_block_test.rb` (54 lines, 6 tests)
- `callback_with_around_type_and_bound_method_test.rb` (25 lines, 2 tests)
- `callback_with_around_type_and_multiple_methods_test.rb` (76 lines, 8 tests)
- `callback_with_around_type_and_terminator_test.rb` (20 lines, 2 tests)
- `callback_with_block_test.rb` (16 lines, 2 tests)
- `callback_with_bound_method_and_arguments_test.rb` (24 lines, 3 tests)
- `callback_with_bound_method_test.rb` (27 lines, 3 tests)
- `callback_with_do_method_test.rb` (14 lines, 2 tests)
- `callback_with_explicit_requirements_test.rb` (25 lines, 6 tests)
- `callback_with_if_condition_test.rb` (14 lines, 2 tests)
- `callback_with_implicit_requirements_test.rb` (25 lines, 6 tests)
- `callback_with_method_argument_test.rb` (14 lines, 2 tests)
- `callback_with_mixed_methods_test.rb` (24 lines, 2 tests)
- `callback_with_multiple_bound_methods_test.rb` (16 lines, 1 test)
- `callback_with_multiple_do_methods_test.rb` (22 lines, 2 tests)
- `callback_with_multiple_method_arguments_test.rb` (22 lines, 2 tests)
- `callback_with_terminator_test.rb` (18 lines, 3 tests)
- `callback_with_unbound_method_test.rb` (11 lines, 1 test)
- `callback_with_unless_condition_test.rb` (14 lines, 2 tests)
- `callback_without_arguments_test.rb` (11 lines, 1 test)
- `callback_without_terminator_test.rb` (10 lines, 1 test)

## Acceptance criteria

- [ ] Guards are awaited in order, and evaluation stops at the first that fails.
- [ ] A trails-only test: a guard answering a promise of `false` refuses, for `if` and for `unless`.
- [ ] A halt (`throw :halt`) from an async callback is caught through `kernelCatch`.
- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
