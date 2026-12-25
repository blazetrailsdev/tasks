---
title: "Two events at once on one record"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 520
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:10Z"
assignee: "state-machines-overlapping-events"
blocked-by: null
closed-reason: null
---

## Context

Acceptance for RFC § 4. Upstream's own tests start threads; trails can also clash on one
thread through `Promise.all`, which upstream cannot test.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/test/unit/transition_collection/`:

- `transition_collection_with_claims_test.rb` (245 lines, 11 tests)

`vendor/state-machines/v0.306.0/test/unit/transition/`:

- `transition_fiber_deadlock_test.rb` (51 lines, 2 tests)
- `transition_thread_current_preservation_test.rb` (87 lines, 4 tests)

## Acceptance criteria

- [ ] Trails-only: of two events started with `Promise.all` on one record, one succeeds and the other is refused with `contended`. The test fails if `Fiber.fork` is removed.
- [ ] Trails-only: an event fired and awaited inside a callback of the first is allowed.
- [ ] Trails-only: after either outcome, including an error, a later event is not refused.
- [ ] Trails-only: two records transition at the same time without affecting each other.
- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
