---
title: "Transition specs, part 1 of 3"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:50Z"
assignee: "state-machines-transition-specs-1"
blocked-by: null
closed-reason: null
---

## Context

Specs for one transition: its callbacks, halting, rollback and preview.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/transition/`:

- `transition_after_being_performed_test.rb` (38 lines, 6 tests)
- `transition_after_being_persisted_test.rb` (37 lines, 6 tests)
- `transition_after_being_rolled_back_test.rb` (27 lines, 4 tests)
- `transition_before_chain_snapshot_test.rb` (29 lines, 2 tests)
- `transition_equality_test.rb` (42 lines, 6 tests)
- `transition_loopback_test.rb` (15 lines, 1 test)
- `transition_perform_test.rb` (37 lines, 5 tests)
- `transition_persisted_test.rb` (92 lines, 14 tests)
- `transition_preview_bookkeeping_test.rb` (100 lines, 5 tests)
- `transition_preview_test.rb` (159 lines, 16 tests)
- `transition_test.rb` (73 lines, 20 tests)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
