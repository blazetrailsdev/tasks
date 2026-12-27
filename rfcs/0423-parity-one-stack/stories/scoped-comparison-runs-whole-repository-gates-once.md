---
title: "A scoped comparison of several packages runs its whole-repository gates once"
status: in-progress
updated: 2026-12-27
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: trails#11918
claim: "2026-12-27T02:38:34Z"
assignee: "mark-readers-accept-a-row-of-the-wrong-shape"
blocked-by: null
closed-reason: null
---

## Context

The scoped comparison job runs `pnpm exec parity comparison --package "$unit"` once per unit
(`.github/workflows/ci.yml`, step "Scoped comparison", the `for unit in $units` loop). Two gates read the
whole repository every time:

- `legacy` (`packages/parity/lib/comparison.ts:129`, `repoWide: true`) has the same answer for every unit.
  `--no-repo-wide` leaves it out, and the loop does not pass it. It took 5 to 8 s a unit.
- `dead-ports` (`comparison.ts:105`) parses every package's source to judge one package
  (`deadPorts`, `packages/parity/lib/api-compare/lint-dead-ports.ts`). It took 9 to 10 s a unit, and
  trails#11901 added about a third to its CPU time (32 s to 43 s locally, on a busy machine).

Run 51993774670 compared seven units in 163 s, about 23 s a unit. The figures are in
`scoped-comparison-job-duration-after-the-command`. `post-compare-gates-share-one-process` and
`parity-gates-share-one-typescript-program` share work between the gates of one unit, not between units.

## Acceptance criteria

- A scoped job with several units runs each `repoWide` gate once.
- `dead-ports` parses the source once for all of the job's units, with the same verdict for each unit as a
  run of that unit alone.
- The step's time for a run of several units is recorded before and after.
