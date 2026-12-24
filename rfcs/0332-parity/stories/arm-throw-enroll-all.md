---
title: "arm-throw-enroll-all"
status: draft
updated: 2026-12-24
rfc: "0332-parity"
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

`armThrow` is `parity:api:arms`, the missing-`throw` mark (`GATED_PACKAGES`, `packages/parity/lib/api-compare/arm-throw-mark.ts`). Story `parity-gate-package-lists-read-package-config` moved its
package list into each `parity.config.ts`: every compared unit is held unless its
config's `exempt.armThrow` names a receipt. The 58 units that were not in the list then
carry `CONVERGEABLE arm-throw-enroll-all`; `grep -l 'arm-throw-enroll-all' packages/*/parity.config.ts` finds them.

The exemptions are recorded as they were, not measured: a unit may already be at
zero. Measure with `pnpm parity:api --calls`, then `pnpm parity:api:arms:report`.

## Acceptance criteria

- [ ] Every unit already at zero loses its `armThrow` exemption in one PR.
- [ ] Each remaining unit is converged, or held at a mark where the gate has one, and its exemption is deleted. Split by package.
- [ ] No exemption is widened or moved to another receipt, and the units each PR enrolls are added to the names `HELD` pins in `packages/parity/test/config.test.ts` ("the set only grows").
