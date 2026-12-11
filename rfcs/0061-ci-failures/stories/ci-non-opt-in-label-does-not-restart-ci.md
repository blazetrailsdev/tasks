---
title: "A non-opt-in PR label does not restart or cancel CI"
status: in-progress
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: 1
pr: trails#11345
claim: "2026-12-11T01:00:57Z"
assignee: "ci-non-opt-in-label-does-not-restart-ci"
blocked-by: null
closed-reason: null
---

## Context

`.github/workflows/ci.yml` triggers `pull_request` on `labeled` (the `on.pull_request.types` list, ~L42), and PR runs cancel in progress (`concurrency.cancel-in-progress`). Any label added to a PR, including the review-cycle labels btwhooks applies (`reviewed`, `init-review`, `finished`), starts a new full CI run on the same SHA and cancels the run already in progress. On trails#11336, `reviewed` was added at 20:03:53Z, and run 48635516043 started at 20:03:57Z, cancelling 48635264003 on the same SHA. The ~30s "failures" on the cancelled run were noise.

Only the opt-in labels change what CI runs: `run-*`, `website`, `release`.

## Acceptance criteria

- A `labeled` event whose label is not one of the opt-in labels does not start a new CI run, or does not cancel the one in progress, on the same SHA.
- No change can make a `CI` check pass with nothing run. Skipping jobs on `labeled` is not acceptable, because the skipped run would post a green aggregate.
- A test in `scripts/ci-suite-coverage.test.ts` pins the opt-in label list against the labels ci.yml reads.
