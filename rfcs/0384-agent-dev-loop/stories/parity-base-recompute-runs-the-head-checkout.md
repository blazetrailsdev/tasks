---
title: "parity-base-recompute-runs-the-head-checkout"
status: done
updated: 2026-12-17
rfc: "0384-agent-dev-loop"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11528
claim: "2026-12-17T13:11:25Z"
assignee: "parity-base-recompute-runs-the-head-checkout"
blocked-by: null
closed-reason: null
---

## Context

`recomputeOnWorktree` (`packages/parity/lib/main-artifact.ts`) is the fallback
of the assertion ratchet (`packages/parity/lib/test-compare/lint-assertion-mismatches.ts`)
when no `parity-outputs-<sha>` artifact can be downloaded for the base or its 30
nearest first-parent ancestors. It adds a detached worktree of the base,
symlinks this checkout's `node_modules` into it and runs `pnpm parity:test --json`
there.

That command no longer runs the base's code. `parity:test` is `parity test`
(root `package.json`), and `node_modules/.bin/parity` and
`node_modules/@blazetrails/parity` both resolve through the shared symlink to
this checkout's `packages/parity`. So the run measures this checkout, writes to
this checkout's `packages/parity/lib/test-compare/output/`, and the base
worktree gets no output. The gate then exits 2 with "Missing
…/parity-base-…/convention-comparison.json". It has been so since the tooling
became a workspace package (trails#11028).

Reproduced with a stub `gh` that exits 1 first on `PATH`:
`pnpm exec tsx packages/parity/lib/test-compare/lint-assertion-mismatches.ts --no-regen --package thor`.
Found while fixing trails#11519, which strips `PARITY_OUTPUT_DIR` from this
command's environment but does not change where it resolves.

## Acceptance criteria

- [ ] With no artifact available, the recompute runs the base worktree's own
      `packages/parity` over the base worktree's sources, and its outputs land at
      the base worktree's repo paths.
- [ ] It writes nothing under this checkout.
- [ ] A test covers where the recompute command resolves `@blazetrails/parity`,
      and fails on the current code.
