---
title: "inlined-from-bucket-enroll-all"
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

`inlinedFromBucket` is the `inlinedFrom` count of `parity:api:extra:gate` (`INLINED_FROM_PACKAGES`, `packages/parity/lib/api-compare/extra-surface-mark.ts`). Story `parity-gate-package-lists-read-package-config` moved its
package list into each `parity.config.ts`: every compared unit is held unless its
config's `exempt.inlinedFromBucket` names a receipt. The 63 units that were not in the list then
carry `CONVERGEABLE inlined-from-bucket-enroll-all`; `grep -l 'inlined-from-bucket-enroll-all' packages/*/parity.config.ts` finds them. Only `arel` is held today.

The exemptions are recorded as they were, not measured: a unit may already be at
zero. Measure with `pnpm parity:api:extra`.

## Acceptance criteria

- [ ] Every unit already at zero loses its `inlinedFromBucket` exemption in one PR.
- [ ] Each remaining unit is converged, or held at a mark where the gate has one, and its exemption is deleted. Split by package.
- [ ] No exemption is widened or moved to another receipt, and the units each PR enrolls are added to the names `HELD` pins in `packages/parity/test/config.test.ts` ("the set only grows").
