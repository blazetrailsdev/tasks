---
title: "The test_helper assertions"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 890
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:07Z"
assignee: "state-machines-test-helper"
blocked-by: null
closed-reason: null
---

## Context

The core ships 26 assertions for an app's own tests, such as `assert_sm_transition` and
`assert_sm_refused`. They are exported from `@blazetrails/state-machines/test-helper`, and
`vitest` is an optional peer that only this entry imports.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/lib/state_machines/`:

- `test_helper.rb` (392 lines)

`vendor/state-machines/v0.306.0/test/unit/test_helper_assertions/`:

- `callback_assertions_test.rb` (92 lines, 16 tests)
- `machine_definition_assertions_test.rb` (65 lines, 14 tests)
- `possible_transitions_assertions_test.rb` (65 lines, 9 tests)
- `refusal_assertions_test.rb` (231 lines, 38 tests)
- `state_assertions_test.rb` (49 lines, 6 tests)

## Acceptance criteria

- [ ] Assertions that fire an event or evaluate a guard are async.
- [ ] Importing the package root does not load `vitest`.
- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
