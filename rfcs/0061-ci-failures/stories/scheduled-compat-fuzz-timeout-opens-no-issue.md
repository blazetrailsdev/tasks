---
title: "A scheduled compat-fuzz run that times out opens no issue"
status: draft
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`.github/workflows/compat-fuzz.yml` opens, comments on or closes its issue under
`!cancelled() && github.event_name == 'schedule'`. A job that hits its 30-minute `timeout-minutes` counts as
cancelled, so a scheduled run that times out reports nothing. The nightly in `ci.yml` treats a timeout as
red, by reading the cancelled job's annotations from a later job.

## Acceptance criteria

- A scheduled compat-fuzz run that hits its time limit comments on the open issue or opens one.
- A run cancelled by hand or by a newer run still does neither.
- A test in `scripts/ci-suite-coverage.test.ts` covers both.
