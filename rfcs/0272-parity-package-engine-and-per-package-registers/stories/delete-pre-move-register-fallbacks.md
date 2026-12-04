---
title: "Delete the pre-move scripts/ fallbacks in class-paths and the assertion ratchet"
status: in-progress
updated: 2026-12-04
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11091
claim: "2026-12-04T14:17:09Z"
assignee: "delete-pre-move-register-fallbacks"
blocked-by: null
closed-reason: null
---

## Context

The move into `packages/parity` (trails#11028) left two reads that fall back
to a register's pre-move `scripts/` path when the merge-base or main artifact
predates the move:

- `baseRecord` in `packages/parity/lib/api-compare/class-paths.ts`, for
  `constant-residue.json`.
- The base artifact path in `runAsScript` of
  `packages/parity/lib/test-compare/lint-assertion-mismatches.ts`, for
  `convention-comparison.json`. `baseOutputs` (`packages/parity/lib/main-artifact.ts`)
  searches `SEARCH_DEPTH` (30) first-parent commits of main for an artifact.

Both arms are dead once every merge-base and every artifact in that window is
post-move.

## Acceptance criteria

- [ ] At least `SEARCH_DEPTH` main commits after trails#11028 carry a
      `parity-outputs-<sha>` artifact under `packages/parity/lib/`.
- [ ] Both fallbacks are removed; each reads only the current path.
- [ ] `pnpm parity:class-paths:check` and the assertion ratchet stay green.
