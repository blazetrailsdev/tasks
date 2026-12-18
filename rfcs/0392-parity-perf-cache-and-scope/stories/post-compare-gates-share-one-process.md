---
title: "Run the post-compare parity gates in one process that loads each manifest once"
status: in-progress
updated: 2026-12-18
rfc: "0392-parity-perf-cache-and-scope"
cluster: parity-perf-hot-loops
packages: ["parity"]
deps: ["class-paths-residue-check-memoized-and-parallel"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11554
claim: "2026-12-18T17:02:48Z"
assignee: "class-paths-residue-check-memoized-and-parallel"
blocked-by: null
closed-reason: null
---

## Context

The bg-gates spec in `.github/workflows/ci.yml` (from :2316) and
`scripts/ci/scoped-comparison.sh` start about 25 gates, each as its own
`pnpm exec tsx <script>`. Measured 2026-12-18: each start costs about 1s
(plain `node` 0.16s), and each gate parses `ts-api.json` (127MB, about 1.4s)
and often `rails-api.json` (56MB, about 0.9s) for itself. That is roughly
60–80 CPU-seconds of startup and parsing per run, on a job whose gate phase is
CPU-bound (`scripts/ci/bg-gates.mjs`, CI_BG_JOBS = cores − 1).

## Acceptance criteria

- [ ] Each gate's CLI body is an exported function taking the parsed manifests;
      the CLI entry point stays, so `pnpm parity:*` commands are unchanged.
- [ ] One runner loads `ts-api.json` and `rails-api.json` once per unit and runs
      the gates against them, reporting each gate's pass/fail and output under
      its own name.
- [ ] The step commands trailmap's stats sync reads stay unchanged
      (`scripts/ci-suite-coverage.test.ts` green without edits).
- [ ] The PR body reports the measured CPU-seconds saved on a whole-surface run.
- [ ] If the port exceeds this story's estimate, ship the runner with the
      heaviest gates and file the rest as a follow-up story.
