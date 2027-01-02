---
title: "CI: a draft run that the ready_for_review run cancels reports a failure"
status: in-progress
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#12209
claim: "2027-01-02T10:11:51Z"
assignee: "build-views-strict-locals-render-test-nears-its-timeout"
blocked-by: null
closed-reason: null
---

## Context

Marking a PR ready while its draft run is still going reports a CI failure that is not one.
`.github/workflows/ci.yml:62-64` puts both runs in one concurrency group with `cancel-in-progress`, so the
`ready_for_review` run cancels the draft run. The aggregate job (`ci.yml:3507-3508`) has `if: always()`, so it
still runs in the cancelled run, and its step "Fail if any required job failed, was cancelled, or
unexpectedly skipped" exits 1 on any `cancelled` job. `CI (draft)` turns red, and the worker is told that CI
failed.

Seen on trails#12181, commit `87c7c6f9dc`: run 53204206763 was cancelled by run 53204601085 on the same
commit. Its jobs had all passed, been skipped or been cancelled, and job 164759386033, `CI (draft)`, failed.
The full run had no failure at that time, and the PR merged from the same commit.

`ci-stale-draft-push-run-cancels-ready-for-review-run` (trails#11789) is the opposite case, where the draft
run cancelled the full one.

## Acceptance criteria

- A draft run that a newer run of the same PR cancels does not report `CI (draft)` as `failure`.
- A job that is cancelled for another reason, such as its time limit, still fails the aggregate, and `CI` never passes without its lanes having run.
- A test in `scripts/ci-suite-coverage.test.ts` or `scripts/ci/plan.test.mjs` pins the rule.
