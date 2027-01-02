---
title: "A draft run superseded while changes runs reports a failed CI"
status: draft
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The `ci` job's name and its `DRAFT` value in `.github/workflows/ci.yml` both read
`needs.changes.outputs.draft`. When a newer run of the PR cancels this one while `changes` is still
running, that output is empty. The job is then named `CI`, not `CI (draft)`, and reports a failure
for a run that was only superseded. It happens when a draft is pushed or marked ready within seconds of the
last run starting. The newer run reports its own result, so nothing merges wrongly.

`github.event.pull_request.draft` would answer, but `scripts/ci-suite-coverage.test.ts` ("decides the
plan and the check name by the PR's draft state now, not the payload's") bars it because it goes stale.

## Acceptance criteria

- A draft run superseded before `changes` finishes does not report a failed check.
- `CI` never passes for a run whose lanes did not run, and the payload's draft flag still decides no plan.
- A test in `scripts/ci-suite-coverage.test.ts` covers it.
