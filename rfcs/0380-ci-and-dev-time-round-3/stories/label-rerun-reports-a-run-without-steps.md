---
title: "The label re-run fails at once on a run whose first job never started"
status: done
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: null
packages: ["scripts"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11418
claim: "2026-12-14T01:13:21Z"
assignee: "changed-code-runs-the-tests-of-its-dependents"
blocked-by: null
closed-reason: null
---

## Context

Review of trails#11411 left one case open in `scripts/ci/rerun-for-label.mjs`, `readsLabels`. It tells an old workflow from a new one by looking for the "Read the PR's labels" step in the run's `Detect changed paths` job.

- A job cancelled before it got a runner is `completed` with no steps, so a run of the current workflow is reported as one that does not read labels.
- A completed run with no jobs answers `null`, so the script polls until its 10-minute limit.

Both end red and re-run nothing, and a push recovers, so no green `CI` is at risk.

## Acceptance criteria

- [ ] A completed run whose job has no steps, or that has no jobs, fails at once with a message saying the workflow version cannot be read and to push.
- [ ] `scripts/ci/rerun-for-label.test.mjs` covers both.
