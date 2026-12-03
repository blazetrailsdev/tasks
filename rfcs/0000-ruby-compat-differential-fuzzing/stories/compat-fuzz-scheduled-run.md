---
title: "compat-fuzz runs every spec on a schedule and reds on a new mismatch"
status: draft
updated: 2026-12-03
rfc: "0000-ruby-compat-differential-fuzzing"
cluster: tooling
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

compat-fuzz (`pnpm compat:fuzz`) runs only by hand, so a later change can
reintroduce a divergence a spec once caught, if no regression test pins that
case. `run` already exits 1 on any mismatch, and the JS-representation
statuses are reported separately.

## Acceptance criteria

- [ ] A scheduled GitHub Actions workflow installs Ruby 3.3.11 and runs `pnpm compat:fuzz run --seed <fixed> --iterations 0` over every spec.
- [ ] It fails only on statuses other than `match`, `lossy_input`, `int_float` and `encoding`, or on an explicit per-spec allowlist of documented PERMANENT gaps.
- [ ] A failure reaches the same channel other scheduled-job failures use.

## Verification

```sh
gh workflow run compat-fuzz.yml   # a manual dispatch reports green on main
```
