---
title: "parity-changed-runs-units-in-parallel"
status: blocked
updated: 2026-12-17
rfc: "0384-agent-dev-loop"
cluster: null
packages: []
deps:
  - parity-output-dir-is-per-unit
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-17T01:22:20Z"
assignee: "parity-changed-runs-units-in-parallel"
blocked-by: "waits on parity-output-dir-is-per-unit: every file a scoped run writes (api-compare/test-compare output/, privates manifest, eslint manifests) is shared, so per the story's own criteria no unit may run concurrently"
closed-reason: null
---

## Context

`pnpm parity:changed` runs each changed package's gate stack one at a time.
`steps()` (`packages/parity/lib/changed.ts:117-129`) builds one
`bash scripts/ci/scoped-comparison.sh <pkg>` step per unit, and `main()`
(`changed.ts:371-377`) runs them in order through `sh()`, a blocking
`spawnSync` (`changed.ts:326-328`). The first unit also runs the unscoped
steps. Every later unit gets `COMPARISON_UNSCOPED_RAN=1`
(`scripts/ci/scoped-comparison.sh:117`).

Each unit takes about 20–30s, so the wait grows with the number of packages a
change touches. A CLAUDE.md citation sweep (trails, the
claude-md-move-porting-mechanism-sections bundle) touched comments in 38
packages. That is about 15–20 minutes of serial gate time before the pre-push
hook (`packages/parity/lib/pre-push.ts`) lets the push through.

## Acceptance criteria

- [ ] The unscoped steps (the first unit's unscoped half, `reasons` and
      `legacy`) run once, first. Then the per-unit `scoped-comparison.sh` and
      `<pkg> receipts` steps run in a bounded pool, with an async spawn in place
      of `spawnSync`. The pool size defaults to a fraction of the cores, can be
      set by a flag or environment variable, and 1 gives today's serial
      behaviour.
- [ ] Before enabling the pool, find every file a scoped run writes: the
      api-compare / test-compare manifests, the gitignored outputs and the
      privates manifest (`scoped-comparison.sh` `privates-manifest` step). Each
      one is per-package or written only by the unscoped steps, or the units
      that share it stay serial.
- [ ] Each unit's output is buffered and printed as one block, prefixed with
      its label, so logs from different units do not interleave.
- [ ] The per-unit pass record (`result.units`) and the `failed` list are
      unchanged, and the pre-push hook accepts the result.
- [ ] The tail steps (`whole Ruby manifest`, `naming-shape`) still run after
      all units finish.
- [ ] A test in `packages/parity/test` covers the step order: the unscoped
      steps first, units in the pool, the tail steps last.

## Notes

RFC 0384's non-goals give restructuring `parity:changed` to RFC 0285. This
story changes only how the existing steps are scheduled. Rehome it to 0285 if
the reviewer reads it as restructuring.
