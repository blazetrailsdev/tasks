---
title: "Cutover: CI and the `parity:*` scripts run the new runner for the signed-off gates"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: cutover
packages: [parity, scripts]
deps:
  - parity-cutover-scoreboard-criteria-and-signoff
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

Until this story, CI's comparison jobs run the old modules by path
(`.github/workflows/ci.yml:2550-2839`), the scoped job runs `scripts/ci/scoped-comparison.sh`
(`:2985`), and `pnpm parity:changed` shells the same script (`packages/parity/lib/changed.ts:68`). The
stats sync has been reading `parity-stats.v1.json` for at least 7 days (cutover criterion 4).

## Acceptance criteria

- [ ] Only gates listed in the cutover record's sign-off are switched.
- [ ] For those gates the full and scoped CI jobs call the new runner. The job names `Rails API/Test Comparison` and `Rails API/Test Comparison (scoped)` are kept, and `parity-outputs-<sha>` still contains `package-summary.json`, `convention-comparison.json` and `parity-stats.v1.json` at the same paths.
- [ ] The root `parity:*` script for each switched gate calls the new runner and exits with the same code on the same input.
- [ ] The old modules for switched gates stay in the tree, callable by path, and the advisory job keeps diffing them for one further week.
- [ ] The contract suite passes unchanged. `classifyCompareStep` gains no new branch: commits after cutover are read from the artifact, and the sync's fallback count for new commits stays zero.
- [ ] `pnpm parity:changed` runs `parity check --changed` in process.
- [ ] Rollback is one revert of this PR, stated and tested by reverting on a branch and running the comparison job.

## Definition of done

Deleting any old module, script or entry point does not belong to this story.
