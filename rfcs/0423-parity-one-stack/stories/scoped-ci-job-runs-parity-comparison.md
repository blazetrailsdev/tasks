---
title: "The scoped CI job runs `parity comparison`, and `scoped-comparison.sh` is deleted"
status: in-progress
updated: 2026-12-26
rfc: "0423-parity-one-stack"
cluster: stack
packages: [parity, scripts]
deps:
  - parity-scoped-verdicts-equal-full-verdicts
  - stats-feed-pinned-to-the-parsers-trailmap-runs
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11883
claim: "2026-12-26T11:44:33Z"
assignee: "local-parity-check-runs-the-preflight-count-gates"
blocked-by: null
closed-reason: null
---

## Context

The gate list exists three times: the `GATES` table in `packages/parity/lib/comparison.ts`, the steps
of the job `rails-comparison` in `ci.yml`, and `scripts/ci/scoped-comparison.sh`, which the job
`rails-comparison-scoped` loops over. `packages/parity/test/comparison.test.ts` holds the three equal.

The scoped job is safe to change first. The stats sync takes logs only from the job named exactly
`Rails API/Test Comparison`, and this one is named `Rails API/Test Comparison (scoped)`.

## Acceptance criteria

- [ ] `rails-comparison-scoped` runs `parity comparison --package <unit>` for each unit in its scope.
- [ ] `scripts/ci/scoped-comparison.sh` is deleted, with the half of `comparison.test.ts` that compares against it and the assertion in `scripts/ci-suite-coverage.test.ts` that names it.
- [ ] The job's name does not change, and it still differs from the full job's name (tested today in `ci-suite-coverage.test.ts`).
- [ ] The PR body lists each gate the script ran and the command does not, or the reverse, with the reason. No gate is lost without one.
- [ ] The job's duration on one PR is given before and after. It is not slower.
