---
title: "A check that a scoped comparison gives the same verdict as the full one"
status: in-progress
updated: 2026-12-25
rfc: "0423-parity-one-stack"
cluster: trust
packages: [parity]
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11853
claim: "2026-12-25T15:44:28Z"
assignee: "parity-scoped-verdicts-equal-full-verdicts"
blocked-by: null
closed-reason: null
---

## Context

`parity comparison --package <unit>` (`packages/parity/lib/comparison.ts`) and `parity changed` run
the gates over one unit. Between trails#10987 and trails#11291, five stories reported a scoped run
that was red where the full run of the same tree was green, each found by hand on somebody's PR. On
2026-12-24 none of the five reproduces: scoped runs of activerecord, actionview, actiontext,
actionmailer and mail pass every gate at 2198674e0d. Which change fixed each was not traced. Nothing
compares the two runs, so the next disagreement will be found on a PR as well.

`packages/parity/lib/engine/verify/` already holds a verdict differ (`VerdictRow`, `markVerdicts`,
`GateDiff`) written to compare the dropped engine with the old gates. It can be moved and reused here
if it fits; otherwise it goes with the rest of the engine.

## Acceptance criteria

- [ ] A command runs the full comparison once and the scoped comparison for each unit asked for, on one tree, and prints every finding one side has and the other lacks, by gate and unit. It exits non-zero when there is one.
- [ ] It runs over every unit once on `main`, and the PR body holds the result. Each disagreement is a story in this RFC, or is matched to one that exists.
- [ ] A disagreement that is known and has a story can be listed with that story id. The list only shrinks, and an entry that no longer disagrees fails.
- [ ] It runs on a schedule or on `main`, not on every PR, and adds nothing to the job named `Rails API/Test Comparison`.
- [ ] A test plants a disagreement and sees it reported.

## Notes

The full run is minutes long and a unit's run is not free. Take a unit list, and bound the number that
run at once with `PARITY_GATE_JOBS`.
