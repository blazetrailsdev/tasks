---
title: "parity:changed covers the CI gates a ruby-compat change can red"
status: in-progress
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11820
claim: "2026-12-24T20:14:52Z"
assignee: "ar-shard-queue-refused-leg-takes-static-share"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:changed --full` is the pre-push check (`packages/parity/lib/changed.ts`;
root `CLAUDE.md`, "Before you open the PR", step 11). For a change to
`packages/ruby-compat` it passed on trails#11793 while CI then failed on checks it
does not run:

- Extra surface: `pnpm parity:api:extra` (stale receipts) and `pnpm parity:api:extra:gate`.
- Promise counts: `packages/parity/lib/promise-count.ts` (`.github/workflows/ci.yml:336`).
- Package size: `scripts/package-size/measure.ts` (`ci.yml:246`).
- Boot graph: `scripts/boot-graph/measure.mts` (`ci.yml:252`), marks and `scc-map.json`.

Each was a separate red CI round. Package size and boot graph are not in the
`CLAUDE.md` checklist at all.

## Acceptance criteria

- With `ruby-compat` changed, `pnpm parity:changed --full` runs these checks, or
  prints the command for each one it leaves to CI.
- The `CLAUDE.md` checklist names the package-size and boot-graph checks.
- A test in `packages/parity/test/` covers the plan for a `ruby-compat` change.
