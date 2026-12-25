---
title: "Branch specs, and one Callback spec that needs a Machine"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers", "state-machines-test-helper"]
deps-rfc: []
est-loc: 950
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:12Z"
assignee: "state-machines-branch-specs"
blocked-by: null
closed-reason: null
---

## Context

Specs for `Branch`, including the guards on another machine's state (`if_state` and the rest).
`callback_with_bound_method_identity_test.rb` is here because its second class builds a
`Machine` and uses `assertBeforeTransition`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/branch/`:

- `branch_test.rb` (22 lines, 5 tests)
- `branch_with_conflicting_conditionals_test.rb` (22 lines, 4 tests)
- `branch_with_conflicting_from_requirements_test.rb` (7 lines, 1 test)
- `branch_with_conflicting_on_requirements_test.rb` (7 lines, 1 test)
- `branch_with_conflicting_to_requirements_test.rb` (7 lines, 1 test)
- `branch_with_different_requirements_test.rb` (32 lines, 8 tests)
- `branch_with_except_from_matcher_requirement_test.rb` (7 lines, 1 test)
- `branch_with_except_from_requirement_test.rb` (28 lines, 7 tests)
- `branch_with_except_on_matcher_requirement_test.rb` (7 lines, 1 test)
- `branch_with_except_on_requirement_test.rb` (28 lines, 7 tests)
- `branch_with_except_to_matcher_requirement_test.rb` (7 lines, 1 test)
- `branch_with_except_to_requirement_test.rb` (28 lines, 7 tests)
- `branch_with_from_matcher_requirement_test.rb` (16 lines, 3 tests)
- `branch_with_from_requirement_test.rb` (35 lines, 9 tests)
- `branch_with_if_conditional_test.rb` (22 lines, 4 tests)
- `branch_with_implicit_and_explicit_requirements_test.rb` (19 lines, 3 tests)
- `branch_with_implicit_from_requirement_matcher_test.rb` (16 lines, 3 tests)
- `branch_with_implicit_requirement_test.rb` (16 lines, 3 tests)
- `branch_with_implicit_to_requirement_matcher_test.rb` (13 lines, 2 tests)
- `branch_with_invalid_state_guards_test.rb` (33 lines, 4 tests)
- `branch_with_multiple_except_from_requirements_test.rb` (16 lines, 3 tests)
- `branch_with_multiple_except_on_requirements_test.rb` (13 lines, 2 tests)
- `branch_with_multiple_except_to_requirements_test.rb` (16 lines, 3 tests)
- `branch_with_multiple_from_requirements_test.rb` (13 lines, 2 tests)
- `branch_with_multiple_if_conditionals_test.rb` (16 lines, 2 tests)
- `branch_with_multiple_implicit_requirements_test.rb` (42 lines, 10 tests)
- `branch_with_multiple_to_requirements_test.rb` (16 lines, 3 tests)
- `branch_with_multiple_unless_conditionals_test.rb` (16 lines, 2 tests)
- `branch_with_nil_requirements_test.rb` (22 lines, 5 tests)
- `branch_with_no_requirements_test.rb` (28 lines, 6 tests)
- `branch_with_on_matcher_requirement_test.rb` (13 lines, 2 tests)
- `branch_with_on_requirement_test.rb` (35 lines, 9 tests)
- `branch_with_state_guards_test.rb` (189 lines, 27 tests)
- `branch_with_to_matcher_requirement_test.rb` (16 lines, 3 tests)
- `branch_with_to_requirement_test.rb` (35 lines, 9 tests)
- `branch_with_unless_conditional_test.rb` (22 lines, 4 tests)
- `branch_without_guards_test.rb` (22 lines, 4 tests)

`vendor/state-machines/v0.306.0/test/unit/callback/`:

- `callback_with_bound_method_identity_test.rb` (44 lines, 7 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
- [ ] `source_location` has no JS counterpart (`docs/porting/runtime-facts.md`), so `test_should_keep_its_source_location` is `PERMANENT-SKIP`.
