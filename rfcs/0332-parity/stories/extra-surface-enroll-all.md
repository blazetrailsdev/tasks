---
title: "extra-surface-enroll-all"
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

`extraSurface` is `parity:api:extra:gate` (`COUNTED_PACKAGES`, `packages/parity/lib/api-compare/extra-surface-mark.ts`). Story `parity-gate-package-lists-read-package-config` moved its
package list into each `parity.config.ts`: every compared unit is held unless its
config's `exempt.extraSurface` names a receipt. The 50 units that were not in the list then
carry `CONVERGEABLE extra-surface-enroll-all`; `grep -l 'extra-surface-enroll-all' packages/*/parity.config.ts` finds them. A unit whose exemption goes is held to a mark row, unless its `extraSurface` is `tagged-only` or `rowless`.

The exemptions are recorded as they were, not measured: a unit may already be at
zero. Measure with `pnpm parity:api:extra`.

## Acceptance criteria

- [ ] Every unit already at zero loses its `extraSurface` exemption in one PR.
- [ ] Each remaining unit is converged, or held at a mark where the gate has one, and its exemption is deleted. Split by package.
- [ ] No exemption is widened or moved to another receipt, and the units each PR enrolls are added to the names `HELD` pins in `packages/parity/test/config.test.ts` ("the set only grows").
