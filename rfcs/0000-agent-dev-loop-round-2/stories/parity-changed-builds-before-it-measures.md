---
title: "parity:changed brings dist up to date before it measures"
status: draft
updated: 2026-12-21
rfc: "0000-agent-dev-loop-round-2"
cluster: gate-feedback
packages: [parity]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

The extractor reads other packages through `dist/*.d.ts` and stops when `dist` is older than the sources (`staleBuildMessage`, `packages/parity/lib/api-compare/build-freshness.ts`). The message, or the `API_COMPARE_ALLOW_STALE` override, appears in 43 of the 72 sampled sessions. One appended line in chunky-png made `parity:changed` fail after 26s, with the compare and every gate behind it skipped. `tsc --build` takes about 1s on a warm tree.

## Acceptance criteria

- [ ] `parity:changed` runs the type build before any unit. It uses the same command as `pnpm typecheck`, so the pre-push hook finds nothing left to do.
- [ ] If the build fails, it prints the compiler errors and stops before measuring.
- [ ] A build does not change the inputs a recorded pass is keyed on, so an unchanged unit is still skipped.
- [ ] `parity:api` and the other direct commands keep the stale-build stop.
