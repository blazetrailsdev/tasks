---
title: "scoped-comparison.sh compares a set of packages in one call"
status: ready
updated: 2026-12-16
rfc: "0000-agent-dev-loop"
cluster: parity-changed-speed
packages: [parity]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`parity:changed` (`packages/parity/lib/changed.ts:103-117`) and CI's Scoped comparison job (`.github/workflows/ci.yml:2739-2745`) call `scripts/ci/scoped-comparison.sh <pkg>` once per package. Each call repeats the forced `ruby-api` extraction (`API_COMPARE_FORCE=1 ruby extract-ruby-api.rb`) and `ruby-tests`, because the call narrows `LIB_PATHS_JSON` / `TEST_PATHS_JSON` to one package (`scoped-comparison.sh:55-58`). A 45-package change takes about 20 minutes. See RFC Part 2.

## Acceptance criteria

- [ ] `scoped-comparison.sh` accepts one or more packages, narrows the path JSONs to their union, and runs `ruby-api`, `ruby-tests` and `privates-manifest` once per call.
- [ ] Per-package gates (`ts-api`, `compare`, the ratchets, `test-compare`, `assertions`) run for each package in one `bg-gates` spec, each with a distinct gate id, and a failure names its package.
- [ ] `parity:changed` and the CI Scoped comparison step each make a single call with every changed enrolled package.
- [ ] On a single package, the results are identical to today's run (same gate set, same pass or fail).

## Verification

`time pnpm parity:changed` on a branch touching 10+ enrolled packages, before and after.
