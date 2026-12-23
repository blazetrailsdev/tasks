---
title: "Local parity commands build a stale dist instead of stopping"
status: in-progress
updated: 2026-12-22
rfc: "0403-agent-dev-loop-round-2"
cluster: gate-feedback
packages: [parity]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11730
claim: "2026-12-22T23:33:16Z"
assignee: "parity-changed-ends-with-the-failing-gate"
blocked-by: null
---

## Context

The extractor reads other packages through `dist/*.d.ts` and stops when `dist` is older than the sources (`staleBuildMessage`, `packages/parity/lib/api-compare/build-freshness.ts`). In the sample, 36 of 72 sessions show that stop. 29 calls hit it directly, 14 through `parity:changed` and 15 through `parity:api`. Another 43 are agents reading a saved log to find it. Both commands need the fix.

One appended line in chunky-png made `parity:changed` fail after 26s, with the compare and every gate behind it skipped. `tsc --build` takes about 1s on a warm tree.

## Acceptance criteria

- [ ] Off CI, every command that would stop on a stale or missing build runs the type build first, then measures. It uses the same command as `pnpm typecheck`.
- [ ] `parity:changed` builds once, before its pool starts, so that units never build side by side.
- [ ] If the build fails, the command prints the compiler errors and stops before measuring.
- [ ] With `CI` set, the stop stays as it is: there, a stale `dist` is a job error.
- [ ] The build does not change the inputs a recorded pass is keyed on, so an unchanged unit is still skipped.
- [ ] A command that finds `dist` fresh runs no build.
