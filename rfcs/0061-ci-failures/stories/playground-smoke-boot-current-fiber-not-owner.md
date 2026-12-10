---
title: "playground-smoke-boot-current-fiber-not-owner"
status: in-progress
updated: 2026-12-10
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11315
claim: "2026-12-10T00:00:46Z"
assignee: "playground-smoke-boot-current-fiber-not-owner"
blocked-by: null
closed-reason: null
---

## Context

`Playground smoke (chromium)` failed on trails#11220 (run 47753881793, job 146412810191). That PR touches only the trailties plugin generator templates and trailties test support. The playground boot logged `Boot failed: ThreadError: current fiber not owner`, then `locator.waitFor: Timeout 120000ms exceeded`. The failure artifact is `playground-smoke-failure-chromium`.

`ThreadError: current fiber not owner` is the error ruby-compat raises when a Monitor or Mutex is released by an owner that does not hold it. So the playground boot appears to exit a monitor-guarded section from a different async context than the one that entered it.

## Acceptance criteria

- [ ] Trace the raise site of `current fiber not owner` in the playground boot (a repro from the failure artifact, or a local `pnpm --filter @blazetrails/website` smoke run).
- [ ] Fix the monitor/mutex ownership bug, or record the run as a flake with evidence that it does not reproduce.
- [ ] Playground smoke (chromium) is green on main across repeated runs.
