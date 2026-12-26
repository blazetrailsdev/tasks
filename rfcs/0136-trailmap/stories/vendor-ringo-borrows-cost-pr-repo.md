---
title: "Bump the ringo pin past a4d8104: vendor-ringo.sh must borrow costPRRepo"
status: draft
updated: 2026-12-26
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

ringo `a4d8104` made `webhook/parity.go` read one repository's rows: it calls `costPRRepo()` at lines 198 and 324. That function is `return envOr("COST_PR_REPO", "blazetrailsdev/trails")` at `webhook/sessioncost_roll.go:142`. `scripts/vendor-ringo.sh:238` has `borrowed="envOr"`, so the next re-vendor stops with "webhook/parity.go uses costPRRepo ... neither extracted nor stubbed". Building `parity.go` alone at `a4d8104` confirms the undefined names are `envOr`, `costPRRepo` and `parityHTML`.

The pin is `a73b31b` (trailmap#298), one commit behind, and `pnpm ringo:pin` reports it as stale until this lands.

The two queries now filter on `repository`, so the fixture stats database that `scripts/gate-ringo-parity.ts` writes needs that column with matching rows. trailmap#297 (branch `trailmap-stats-tables-carry-a-repository`) works on the same column on trailmap's side; check what it changed first.

## Acceptance criteria

- [ ] `borrowed` in `scripts/vendor-ringo.sh` includes `costPRRepo`, and `./scripts/vendor-ringo.sh <btwebooks> main` completes at `a4d8104` or later.
- [ ] `pnpm gate:parity --fixture` passes at the new pin, and its `--self-test` goes red.
- [ ] `pnpm ringo:pin` reports the pin as current.
