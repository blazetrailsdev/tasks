---
title: "EvalHelpers: calling guards and callbacks"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core
packages: ["state-machines"]
deps: ["state-machines-package-setup"]
deps-rfc: []
est-loc: 530
priority: null
pr: trails#11860
claim: "2026-12-25T19:02:47Z"
assignee: "state-machines-eval-helpers"
blocked-by: null
closed-reason: null
---

## Context

`evaluate_method` calls a guard or callback given as a name, a function or a bound method,
and passes only as many arguments as it takes. JS functions report `length`, which leaves
out rest and default parameters (`docs/porting/runtime-facts.md`, "Arity -1").

A plain string names a method (RFC § 2). The three test files about evaluating Ruby source
(24 tests) are skipped: `eval_helpers_string_test.rb`,
`eval_helpers_string_with_block_test.rb` and `eval_helpers_validate_eval_string_test.rb`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/lib/state_machines/`:

- `eval_helpers.rb` (101 lines)

`vendor/state-machines/v0.306.0/test/unit/eval_helper/`:

- `eval_helpers_proc_block_and_explicit_arguments_test.rb` (12 lines, 1 test)
- `eval_helpers_proc_block_and_implicit_arguments_test.rb` (12 lines, 1 test)
- `eval_helpers_proc_test.rb` (11 lines, 1 test)
- `eval_helpers_proc_with_arguments_test.rb` (11 lines, 1 test)
- `eval_helpers_proc_with_block_test.rb` (11 lines, 1 test)
- `eval_helpers_proc_with_block_without_arguments_test.rb` (17 lines, 1 test)
- `eval_helpers_proc_with_block_without_object_test.rb` (12 lines, 1 test)
- `eval_helpers_proc_without_arguments_test.rb` (16 lines, 1 test)
- `eval_helpers_string_test.rb` (17 lines, 3 tests)
- `eval_helpers_string_with_block_test.rb` (10 lines, 1 test)
- `eval_helpers_symbol_method_missing_test.rb` (17 lines, 1 test)
- `eval_helpers_symbol_private_test.rb` (15 lines, 1 test)
- `eval_helpers_symbol_protected_test.rb` (15 lines, 1 test)
- `eval_helpers_symbol_test.rb` (14 lines, 1 test)
- `eval_helpers_symbol_with_arguments_and_block_test.rb` (14 lines, 1 test)
- `eval_helpers_symbol_with_arguments_test.rb` (14 lines, 1 test)
- `eval_helpers_symbol_with_block_test.rb` (14 lines, 1 test)
- `eval_helpers_test.rb` (11 lines, 1 test)
- `eval_helpers_validate_eval_string_test.rb` (97 lines, 20 tests)
- `eval_helpers_with_event_arguments_test.rb` (89 lines, 11 tests)

## Acceptance criteria

- [ ] `evaluateMethod` and `evaluateMethodWithEventArgs` are ported. They return what the callable returns, promise or not; the caller awaits.
- [ ] A name with no matching method raises, and does not count as a guard that passed.
- [ ] The 24 string tests are `PERMANENT-SKIP`, citing `packages/state-machines/CLAUDE.md`.
- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
