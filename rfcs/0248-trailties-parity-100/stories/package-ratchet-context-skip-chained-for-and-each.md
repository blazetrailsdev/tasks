---
title: "package-ratchet: read a context skip behind a chained .for, and not in .each"
status: in-progress
updated: 2026-12-24
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11814
claim: "2026-12-24T15:44:34Z"
assignee: "global-skip-groups-score-or-receipt-trailties-definitions"
blocked-by: null
closed-reason: null
---

## Context

`testChain` / `contextSkips` in `packages/parity/lib/test-compare/package-ratchet.ts` (trails#11799) read a skip made through a test's context. The last review of that PR probed two forms they get wrong. No trailties test uses either today. This is parity tooling with no Rails counterpart.

- `it.skipIf(x).for(rows)("g", (row, { skip }) => skip())` passes: `testChain` returns `[]` when a modifier's call comes before `.for`, because `calleeChain` stops at a call inside a property access.
- `it.each(rows)("g", (row) => row.skip())` is flagged, though `each` passes row data and no context.

## Acceptance criteria

- [ ] The first form is reported and the second is not, each with a case in `packages/parity/test/test-compare/package-ratchet.test.ts`.
- [ ] `pnpm parity:test:ratchet --package trailties` passes.
