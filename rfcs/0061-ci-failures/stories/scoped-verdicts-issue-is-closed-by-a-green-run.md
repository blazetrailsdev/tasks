---
title: "A green scheduled scoped-verdicts run closes its failure issue"
status: draft
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 25
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`.github/workflows/scoped-verdicts.yml:53-65` still has the step trails#12209 replaced in
`compat-fuzz.yml` and `ci.yml`. A red scheduled run comments on the open "Scheduled scoped-verdicts
failed" issue or opens one, and nothing ever closes it. The step runs only under `failure()`, so a
green run never reaches it.

`compat-fuzz.yml`'s "Open, comment on or close the scheduled run's issue" step is the shape to copy:
it matches the exact title, closes every match when `job.status` is `success`, and has
`continue-on-error: true` so that a `gh` error does not red a green run.

## Acceptance criteria

- The next green scheduled run closes the open issue with a link to that run.
- A red one comments on the open issue, or opens one when there is none. A cancelled run does neither.
- `scoped-verdicts.yml` joins the cases of "%s keeps one issue for its red scheduled runs" in
  `scripts/ci-suite-coverage.test.ts`.
