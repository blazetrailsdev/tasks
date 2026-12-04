---
title: "compat-fuzz runs every spec on a schedule and reds on a new mismatch"
status: in-progress
updated: 2026-12-04
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: tooling
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11084
claim: "2026-12-04T04:46:27Z"
assignee: "compat-fuzz-coverage-report"
blocked-by: null
closed-reason: null
---

## Context

compat-fuzz (`pnpm compat:fuzz`) runs only by hand, so a later change can
reintroduce a divergence a spec once caught, if no regression test pins that
case. `run` already exits 1 on any mismatch, and the JS-representation
statuses are reported separately.

## Acceptance criteria

- [ ] A scheduled GitHub Actions workflow installs Ruby 3.3.11 and runs `pnpm compat:fuzz run --seed <fixed> --count 2000 --iterations 0` over every spec, and reds on a mismatch.
- [ ] Per the RFC's open question 1 recommendation, the same workflow also runs every spec at a date-derived seed. That run only reports: it prints and logs its seed, and does not red the job.
- [ ] It fails only on statuses other than `match`, `lossy_input`, `int_float`, `encoding` and `permanent` (the RFC's "Permanent gaps").
- [ ] A failure reaches the same channel other scheduled-job failures use.

## Verification

```sh
gh workflow run compat-fuzz.yml   # a manual dispatch reports green on main
```
