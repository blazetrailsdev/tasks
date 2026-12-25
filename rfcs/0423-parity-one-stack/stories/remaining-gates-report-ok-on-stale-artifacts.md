---
title: "remaining-gates-report-ok-on-stale-artifacts"
status: in-progress
updated: 2026-12-25
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11840
claim: "2026-12-25T03:15:17Z"
assignee: "arity-pool-compares-a-getter-with-a-dependency-homonym"
blocked-by: null
closed-reason: null
---

## Context

trails' `unreadableArtifactMessage` (`packages/parity/lib/api-compare/gate-regen.ts`) makes the
`arms:throws`, `params`, `blocks`, `predicates`, `parents` and `exports` gates refuse a missing
or stale artifact, and `staleManifestsMessage` (`packages/parity/lib/api-compare/build-freshness.ts`)
does so for the two extra-surface gates. These gates read the same `output/` files and still report OK
on stale ones:

- `packages/parity/lib/api-compare/lint-inlined-from.ts` (`main`): the inlined-from pairs and both
  manifests. Its `--fix` rewrites sources, so a plain age check would refuse the next run of the gate.
- `packages/parity/lib/api-compare/report-void-returns.ts` (`main`, `--gate`): `call-skeletons.json`,
  `ts-api.json`, `rails-api.json`.
- `packages/parity/lib/api-compare/lint-body-pins.ts` (`main`): `body-hashes.json`, whose inputs are the
  vendored Ruby as well as the TS sources.
- `packages/parity/lib/api-compare/receipt-audit.ts` (`--gate`), `lint-bump-ledger.ts` and `lint-deps.ts`:
  the manifests and call artifacts.

No Rails counterpart; this is the repo's own tooling.

## Acceptance criteria

- Each gate above refuses to report OK on a missing or stale input, names the command that rewrites
  it, and honours `API_COMPARE_ALLOW_STALE_BUILD=1`.
- `parity:api:inlined` still passes right after `parity:api:inlined:fix`.
- A test covers the stale case of each.
