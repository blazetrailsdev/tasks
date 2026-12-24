---
title: "The full CI job runs `parity comparison`, so the gate list exists once"
status: ready
updated: 2026-12-24
rfc: "0000-parity-one-stack"
cluster: stack
packages: [parity, scripts]
deps:
  - stats-artifact-soak-before-the-ci-job-changes
  - scoped-ci-job-runs-parity-comparison
  - sync-stats-compare-parse-hygiene
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

After the scoped job moved, the gate list still exists twice: the `GATES` table in
`packages/parity/lib/comparison.ts` and the steps of `rails-comparison`. This is the one change in
the RFC that alters the log the stats sync used to read, so it comes after the soak story.

Without the artifact reader this change stops three of the five compare tables and corrupts nothing
visibly: the README's section on the stats database has the measurement.

## Acceptance criteria

- [ ] `rails-comparison` runs the gates with one `parity comparison` step. Steps that are not gates (setup, manifests, uploads, trails-only scripts: today's `NOT_IN_COMMAND` list) stay as steps.
- [ ] The job's name, its artifact's name and the paths inside the artifact do not change. `package-summary.json` and `parity-stats.v1.json` are written and uploaded even when a gate fails.
- [ ] The tests that hold the old steps in place are replaced in the same PR, not deleted: `stats-feed-pinned-to-the-parsers-trailmap-runs` and `scripts/ci-suite-coverage.test.ts` then require the artifact step, and still require the names and paths above.
- [ ] A failing gate is named in the job's annotations, as it is when each gate is a step.
- [ ] The median duration of eight runs on `main` after the merge is not above the median of the eight before it. The last eight before this RFC took 237 to 647 seconds, median 484.
- [ ] The day after the merge, the live database has rows for the new commits in all five compare tables, as many per commit as before. This is checked before the story is marked done.
- [ ] The PR body says that reverting the PR restores the old steps, and that the log parsers still read them.
