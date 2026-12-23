---
title: "Lower the trailties testMissing mark from 13 to the measured count"
status: in-progress
updated: 2026-12-23
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: trails#11766
claim: "2026-12-23T16:01:39Z"
assignee: "lower-trailties-test-missing-mark"
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/parity/parity-ratchet.json` holds `testMissing` at 13. `pnpm parity:test:ratchet --package trailties` on trails#11728 (f00039c52c) printed, locally and in CI job 158147549641:

    package-ratchet: trailties testMissing fell to 0: lower `testMissing` in packages/trailties/parity/parity-ratchet.json from 13 to 0.

trails#11728 ports no trailties test, so the count fell before it. The last commit to touch the file on main is c0d0b003c2 (trails#11700), which ported the remaining `engine_test` and `test_runner_in_engine` tests. While the mark stays at 13, 13 trailties tests can go missing again without failing the gate.

## Acceptance criteria

- [ ] The count is measured again on current main, from a whole-tree `parity:api` and `parity:test` run.
- [ ] `testMissing` is lowered by hand to that count, and `pnpm parity:test:ratchet --package trailties` passes with no "lower" message.
