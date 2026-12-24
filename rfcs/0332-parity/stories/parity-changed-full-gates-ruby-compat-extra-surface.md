---
title: "parity:changed --full gates the ruby-compat extra-surface marks"
status: draft
updated: 2026-12-24
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

On trails#11787, `pnpm parity:changed --full` passed on commit 10e8cd4dbf, and CI's
"Rails API/Test Comparison" job then failed in `lint-extra-surface-ratchet.ts`:
`ruby-compat internal: mark 753 → current 752` (a stale mark).
`pnpm parity:api:extra:gate` run alone reproduced it locally.

`steps` (`packages/parity/lib/changed.ts:198-226`) adds one unscoped step for
`--full`, `parity:api`, which is the compare without the post-compare gates. The
extra-surface gate runs only inside each unit's scoped `comparison`, and
`ruby-compat` is in `SHARED_PACKAGES` (`changed.ts:68`), not a unit: the passing
run listed `activesupport, rack-timeout, parity:api`. So no step checks the
`ruby-compat` mark, and the pre-push hook lets the push through.

Separately, `pnpm parity:api:extra:tighten` rewrote
`packages/{lograge,oauth2}/parity/extra-surface-internal-mark.json` with sorted
keys and new formatting although no value changed.

## Acceptance criteria

- `pnpm parity:changed --full` on a branch that changes `packages/ruby-compat/lib`
  fails when the `ruby-compat` extra-surface or internal mark is exceeded or stale.
- A test of `steps` in `packages/parity/test/` pins the added step.
- `parity:api:extra:tighten` leaves a mark file untouched when none of its values
  narrows, with a test.
