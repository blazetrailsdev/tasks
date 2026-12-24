---
title: "Promote arity mismatches from advisory to an only-shrink ratchet"
status: ready
updated: 2026-08-28
rfc: "0127-fidelity-tooling-signals-and-hygiene"
packages: [scripts]
cluster: null
deps: []
deps-rfc: []
est-loc: null
priority: 7
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The 2026-08-03 api-signals audit
(`~/.btwhooks/data/github/blazetrailsdev/trails/audits/api-signals-20260803T210012Z.md`)
found 83 live arity mismatches in `output/arity-mismatches.json` with only 1
reasoned exclusion in `scripts/api-compare/arity-exclude.json`. The gate,
`scripts/api-compare/lint-arity-excludes.ts:9-10`, explicitly does NOT ratchet
new mismatches — it only validates the exclude file (malformed/stale rows).
Arity is the largest measured-but-ungated fidelity dimension.

All required machinery already exists and is proven shared:
`diffAgainstBaseline`, `reseed`, `missingScope`, and `compareKeys` in
`scripts/api-compare/lint-call-mismatches.ts` are already imported by
`lint-call-mismatches-wide.ts`. The artifact records `packages` for the
partial-scope determinism guard.

## Acceptance criteria

- A committed baseline seeds the current 83 arity mismatches (keyed like the
  call baselines: package + tsFile + rubyName), each row carrying a seeded
  default reason.
- `pnpm parity:api:arity` (or a sibling lint) fails CI on any NEW arity mismatch
  absent from the baseline and on any STALE baseline row (only-shrink).
- The existing `arity-exclude.json` semantics (reasoned, hand-written, no
  `--write`) are preserved or explicitly folded into the new baseline with the
  reason retained.
- The partial-scope guard aborts gating/reseeding from a `--package`-filtered
  artifact, matching `lint-call-mismatches.ts`.

## Re-verified 2026-08-17 (draft sweep)

Still valid; **numbers refreshed** against a full rebuild +
`API_COMPARE_FORCE=1 pnpm parity:api` on 2026-08-17:

- arity mismatches: **83 → 99** (8,415 compared)
- `scripts/api-compare/arity-exclude.json`: **1 → 0** reasoned exclusions

So the gap widened and the one exclusion that existed has been retired.
`lint-arity-excludes.ts:9-10` still states explicitly that it is NOT a ratchet.
Title was a slug placeholder; set to a real title.

## Under the parity-one-stack RFC, 2026-12-24

- Take a fresh count on `main` first and put it in the PR body. The counts above are months old, and
  paths under `scripts/api-compare/` are now under `packages/parity/lib/api-compare/`.
- `arity-exclude.json` and `lint-arity-excludes.ts` no longer exist, so the criterion about keeping them is
  void. `compare.ts` still prints `arity: a/b` in its summary lines: do not change that text.
- The gate is one more entry in the `GATES` table of `packages/parity/lib/comparison.ts`.
- **Stats database.** The count reaches the stats database only as a new key under `marks` in
  `package-summary.json`, which trailmap stores without a change. The gate prints no line that has the
  shape of a compare summary, its CI command is classified as no compare step, and it changes no
  existing summary line.
