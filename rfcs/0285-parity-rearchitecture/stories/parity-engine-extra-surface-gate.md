---
title: "New engine: extra surface and its ratchet (`parity:api:extra`, `:extra:gate`) over the index"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: gates
packages: [parity]
deps:
  - parity-engine-compare-gate
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

`parity:api:extra` is `packages/parity/lib/api-compare/extra-surface.ts` (reads both manifests at
`:3561-3562`) and its ratchet is `lint-extra-surface-ratchet.ts` (`:93-102`), which gates `novel` and
`total` per package against `extra-surface-mark.json`. Which packages are gated, counted, rowless or
tagged-only is decided by six lists in `extra-surface-mark.ts:142-239`. `package-summary` reports the
two numbers as `extraSurfaceNovel` / `extraSurfaceTotal` (`packages/parity/lib/package-summary.ts:111-112`).

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] Gates `api:extra` (the listing) and `api:extra:gate` (a `mark` gate on `novel` and `total`) over `member` and `tag` facts.
- [ ] Zero diff in `parity-next verify api:extra api:extra:gate` on the full repo, per package, for both numbers and for the list of names.
- [ ] The package classes (`gated`, `counted`, `rowless`, `tagged-only`, `ungated-allowed`) are read from wherever the loaded config or `extra-surface-mark.ts` holds them at the time, and declared as the gate's coverage.
- [ ] `tighten` on a copy of the real marks produces the bytes `parity:api:extra:tighten` produces.
- [ ] The old modules and marks are unchanged.
