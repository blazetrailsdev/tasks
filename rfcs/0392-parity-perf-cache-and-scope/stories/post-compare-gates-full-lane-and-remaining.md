---
title: "post-compare-gates-full-lane-and-remaining"
status: in-progress
updated: 2026-12-18
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11560
claim: "2026-12-18T19:19:08Z"
assignee: "post-compare-gates-full-lane-and-remaining"
blocked-by: null
closed-reason: null
---

## Context

`post-compare-gates-share-one-process` shipped `packages/parity/lib/api-compare/post-compare-gates.ts`
and `manifests.ts`: five gates (`lint-call-args.ts`, `lint-extra-surface-ratchet.ts`,
`report-void-returns.ts`, `lint-unexported.ts`, `lint-inlined-from.ts`) take the
parsed `ts-api.json` / `rails-api.json` through `main(argv, manifests)`, and
`scripts/ci/scoped-comparison.sh` runs them as one `post-compare` task.

Left out:

- The full "Rails API/Test Comparison" job in `.github/workflows/ci.yml` still runs
  each gate as its own step (`Extra-surface ratchet`, `Call-argument ratchet`,
  `Returns-block ratchet`, `Exports ratchet`, `Inlined-from staleness gate`),
  because trailmap's stats sync reads those step commands
  (`packages/parity/lib/sync-stats/classify-compare-step.ts`,
  `extract-step-logs.ts` split on `##[group]Run`).
- Gates that still parse a manifest for themselves: `extra-surface.ts` (`main`
  at :3584 calls `process.exit` inside, so it cannot run in-process),
  `lint-naming-shape.ts` (`readRails`, :193), `lint-call-mismatches.ts`
  (`reportMain`, :949), `class-paths.ts` (`readJson`, :317).

## Acceptance criteria

- [ ] `extra-surface.ts` and `lint-naming-shape.ts` take `Manifests` and join `GATES`;
      `extra-surface.ts`'s `main` returns its exit code, not `process.exit`.
- [ ] The full comparison job runs the runner once, with trailmap's stats sync
      updated in the same PR to read its per-gate lines (`<script>: passed|FAILED`).
- [ ] The PR body reports the CPU-seconds saved on a whole-surface run.
