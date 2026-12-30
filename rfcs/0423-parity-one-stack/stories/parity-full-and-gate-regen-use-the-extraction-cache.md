---
title: "parity:changed --full and the self-regenerating gates use the extraction cache"
status: in-progress
updated: 2026-12-30
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12047
claim: "2026-12-30T00:15:39Z"
assignee: "dead-port-gate-caches-its-parse-per-file"
blocked-by: null
closed-reason: null
---

## Context

`parity changed --full` runs the unscoped compare with `API_COMPARE_FORCE=1` (`packages/parity/lib/changed.ts:241`), and `regenEnv` forces it for every gate that regenerates its own artifact, such as `pnpm parity:api:calls` (`packages/parity/lib/api-compare/gate-regen.ts:56`). The force skips the per-package TS cache, the shared cross-worktree cache and the Ruby manifest cache.

The force came from trails#6660 (2026-08-17), when a cached run could mix entries of an earlier tree and report phantom rows (measured on trails#6647). The cache now records each extraction's read-set and resolution shape, and the unforced stack (`GATES` `ts-api`, `packages/parity/lib/comparison.ts`) already relies on it.

Measured 2026-12-28 on one tree, `parity api --calls`, cached then forced: all 19 JSON outputs compared were identical apart from `generatedAt`. TS extraction took 49s (25 packages extracted, 120 served from the cache) against 333s (145 extracted). The whole command took 449s against 816s. The machine was loaded, so the times are rough.

Since trails#11997 agents run these gates mainly to reproduce a CI failure, so this is the wait they see.

## Acceptance criteria

- `parity changed --full` and `regenerateArtifact` run without `API_COMPARE_FORCE`; a caller that sets it still forces.
- The reseed commands in `packages/parity/lib/commands.ts` keep the force, since they commit what they read.
- A test edits a file that another package's extraction consults and shows that the cached run extracts the importer again, the trails#6647 case.
- The doc comment of `regenerateArtifact` no longer gives the old reason.
