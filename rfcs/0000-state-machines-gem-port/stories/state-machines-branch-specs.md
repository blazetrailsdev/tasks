---
title: "Branch specs"
status: draft
updated: 2026-12-24
rfc: "0000-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 900
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Specs for `Branch`, including the guards on another machine's state (`if_state` and the rest).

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

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
