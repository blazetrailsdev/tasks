---
title: "playground-smoke-boot-steps-regressed-to-ten-minutes"
status: draft
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`System Tests (chromium)` on main went from a 1.0 min weekly median (week of 2026-11-16) to 12.2 min (week of 2026-12-07); the tests themselves (`pnpm vitest run --project system`) take ~0.8 min. Per-step daily medians on main pushes (trailmap stats DB, `workflow_steps`):

- `Boot the browser playground (packages/website/playground)`: 1.9 min (11-26) → 3.4 (11-29) → 3.9 (12-02) → 5.6 (12-03) → 7.4 (12-05) → 9.5 (12-07) → 6.2 (12-10). A steady climb, not one commit: playground smoke checks were added across #11198, #11227, #11240, #11255, #11262, #11268 (Firefox joins the smoke), #11283, #11294, #11308.
- `Boot the browser playground without regex modifier groups`: new on 2026-12-09, adds ~4.3 min; it boots the whole playground a second time.

## Acceptance criteria

- The two playground boot steps together take at most 3 min median on main (from ~10.6 min now), measured over a week of main pushes.
- The second boot reuses the first one's built bundle (no second full build), or runs only on main/schedule, not on every PR.
- Smoke checks that need no fresh boot share one booted page; any check that stays slow is listed in the PR body with its timing.
- The PR body has a before/after table of the step durations.
