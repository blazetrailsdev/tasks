---
title: "A label that changes nothing in CI starts no CI run"
status: in-progress
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: duplicate-runs
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11411
claim: "2026-12-13T23:33:14Z"
assignee: "non-opt-in-label-starts-no-ci-run"
blocked-by: null
closed-reason: null
---

## Context

`.github/workflows/ci.yml:44` triggers `pull_request` on `labeled`, so the
review-cycle labels `init-review` and `reviewed` each start a full CI run on a
commit that already has one. `ci-non-opt-in-label-does-not-restart-ci`
(trails#11345) stopped that run from cancelling the one in progress, by putting
it in a `-label` concurrency group (`ci.yml:61`). The two now run side by side.

From Dec 11 18:00Z to Dec 13, 9,291 of 33,608 PR job-minutes (28%) were beyond
the largest run of each commit. That counts every same-commit duplicate,
including the overlap of `opened` and `ready_for_review`, not labels alone. On
trails#11374, commit `8ee4a934` had two 51-job runs at once, against a limit of
60 concurrent jobs.

GitHub cannot filter `labeled` by label name in `on:`. A job-level `if:` does
not work either: `CI` is the required check and the `ci` job runs under
`always()`, so a run that skips its lanes would post a green `CI`.

Options:

1. **Recommended.** Drop `labeled` from `ci.yml`. A separate workflow listens
   for it and, for an opt-in label only, re-runs the PR's latest CI run. Its
   check has its own name, so it can never satisfy `CI`. A re-run reuses the
   original event payload, so every read of
   `github.event.pull_request.labels` (the `changes` and `plan` jobs, and the
   `ci` job's name) has to come from the API instead. A run still in progress
   has to be cancelled first.
2. Keep `labeled`, and have a non-opt-in run wait for the other run on the same
   commit and copy its result. It holds a job slot and can copy a result that a
   re-run later changes.
3. Have btwhooks stop using GitHub labels for review state. This is outside the
   trails repo.

## Acceptance criteria

- [ ] Adding `init-review`, `reviewed` or `finished` starts no CI lane.
- [ ] Adding each opt-in label (`OPT_IN_LABELS` in
      `scripts/ci/plan.mjs`) still runs its suite on the current
      commit and still gates the merge where it does today.
- [ ] No path posts a passing `CI` check without its lanes having run. The PR
      shows this on a real PR for both kinds of label.
- [ ] The concurrency test in `scripts/ci-suite-coverage.test.ts` ("keeps a
      non-opt-in label from cancelling the run in progress") is replaced by one
      that pins the new rule.
- [ ] The PR body counts runs per commit before and after.

## Definition of done

Skipping jobs on a `labeled` run does not close this story.
