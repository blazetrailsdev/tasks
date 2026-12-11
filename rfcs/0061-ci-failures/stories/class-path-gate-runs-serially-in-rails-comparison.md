---
title: "The class-path gate runs beside the comparison, not after it"
status: in-progress
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11353
claim: "2026-12-11T15:30:12Z"
assignee: "adapter-lock-fallback-thread-arm-and-overlap"
blocked-by: null
closed-reason: null
---

## Context

Follow-up from trails#11281, which measured step times in the whole-surface comparison job. This is CI cost work, not a failure; it is filed here because no CI-cost RFC is active (0028 and 0157 are closed). Rehome it if one opens.

In `.github/workflows/ci.yml`, job `rails-comparison` (Rails API/Test Comparison), the step "Class-path table gate" (`pnpm exec tsx packages/parity/lib/api-compare/class-paths.ts --check`) took about 120s, and it runs serially after the API compare (about 150s) and before the naming-shape gate and the rest of the gate stack. The job is the longest single lane on a PR that reaches the whole surface, so its serial steps set time-to-green. The class-path gate needs `rails-api.json` and the built packages, not the compare's output. `scripts/ci/bg-gates.test.mjs` already covers a background-gate helper used elsewhere in this job.

The job's name (`Rails API/Test Comparison`), its compare step commands and the `parity-outputs-<sha>` artifact on push to main are read by trailmap's stats sync (`trailmap/lib/stats-sync/sync.ts`) and must not change; `scripts/ci-suite-coverage.test.ts` pins them ("keeps the whole-surface comparison and its artifact on every push to main").

## Acceptance criteria

- Run the class-path gate concurrently with the steps it does not depend on (the background-gate helper, or a sibling job restoring the same `rails-api.json` cache), with its failure still failing the job and its output still readable in the log.
- The stats-sync pin test stays green without edits.
- Report the job's wall time before and after on a whole-surface PR.
