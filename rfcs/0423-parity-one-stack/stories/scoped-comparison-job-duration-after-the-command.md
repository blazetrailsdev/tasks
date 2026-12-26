---
title: "Measure the scoped comparison job's CI duration after it runs parity comparison"
status: claimed
updated: 2026-12-26
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: "2026-12-26T19:58:33Z"
assignee: "dead-port-gate-skips-class-methods-and-public-functions"
blocked-by: null
closed-reason: null
---

## Context

trails#11883 replaced `scripts/ci/scoped-comparison.sh` with `parity comparison --package <unit>` in the
job `rails-comparison-scoped` (`.github/workflows/ci.yml`, step "Scoped comparison"). The last
criterion of `scoped-ci-job-runs-parity-comparison`, the job's duration on one PR before and after,
could not be met there: that PR touches CI, so its own run took the full job.

Known figures:

- CI before, run 51722224337: 126 s for the job, 41 s in "Scoped comparison".
- CI before, run 51730773812 (`letter-opener`): 196 s for the job, 90 s in "Scoped comparison".
- Local, `letter-opener`, 4 pinned cores, warm parity cache: script 28.2 s and 29.3 s, command 26.3 s
  and 25.9 s.

The job also gained the steps "Parity stats" and "Upload parity stats", about 2 s locally plus the upload.

## Acceptance criteria

- [ ] The duration of the job and of its "Scoped comparison" step is recorded for a successful scoped run after trails#11883, against a run before it for the same unit and the same parity-cache state.
- [ ] If the job is slower, the cause is named and fixed, or filed as its own story.
