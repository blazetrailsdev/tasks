---
title: "parity:api:naming-shape builds a stale dist before it labels"
status: in-progress
updated: 2026-12-23
rfc: "0403-agent-dev-loop-round-2"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11753
claim: "2026-12-23T12:04:33Z"
assignee: "legacy-names-gate-tolerates-files-deleted-mid-scan"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:naming-shape` extracts through `extractPackage` (`packages/parity/lib/api-compare/lint-naming-shape.ts:212`), not `extract-ts-api.ts`'s `main`, so it never calls `ensureMeasurableBuild` (`packages/parity/lib/api-compare/build-freshness.ts`). It neither builds a stale `dist` nor stops on one: cross-package types are read from whatever `dist` holds. `parity:changed` with only non-enrolled packages changed runs this gate and skips the build too, since it builds only when a unit runs. Review of trails#11730 found this; that PR narrowed `docs/parity-gates.md` to say so.

## Acceptance criteria

- [ ] Off CI, `parity:api:naming-shape` builds a stale or missing `dist` first when it has a changed file to label, and runs no build when it has none.
- [ ] `parity:changed` still builds at most once.
- [ ] With `CI` set, a job that restores a current build does not newly fail.
- [ ] The sentence in `docs/parity-gates.md` that excepts this gate is removed.
