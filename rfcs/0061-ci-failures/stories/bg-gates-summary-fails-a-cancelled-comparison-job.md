---
title: "bg-gates-summary-fails-a-cancelled-comparison-job"
status: done
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11789
claim: "2026-12-24T02:42:07Z"
assignee: "ar-i18n-test-leaks-replaced-backend"
blocked-by: null
closed-reason: null
---

## Context

`.github/workflows/ci.yml:2724`'s "Background gate timings" step runs `node scripts/ci/bg-gates.mjs summary`
under `if: always()`. When the Rails API/Test Comparison job is cancelled during checkout, the script does
not exist yet, so the step fails with `MODULE_NOT_FOUND` and the job concludes `failure` instead of
`cancelled`. Marking trails#11707 ready did this: run 51106950177, job 157817637257, was cancelled by the
newer run and was reported to the PR's agent as a CI failure.

## Acceptance criteria

- [ ] A Rails API/Test Comparison job cancelled before or during checkout concludes `cancelled`, not `failure`
- [ ] The timings still print when a gate step fails
