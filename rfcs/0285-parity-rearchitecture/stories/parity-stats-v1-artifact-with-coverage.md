---
title: "Emit `parity-stats.v1.json`, with explicit coverage, from the existing comparison jobs"
status: ready
updated: 2026-12-09
rfc: "0285-parity-rearchitecture"
cluster: stats
packages: [parity, scripts]
deps:
  - parity-stats-contract-fixtures-and-summary-shape
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The sync reads numbers from log text. RFC § "The frozen contract" (b) requires a versioned
structured artifact to exist, and the sync to read it, before any log text or step command changes;
§ "Coverage is part of the contract" requires it to say what the run covered. (Both sections are in
RFC 0285, whose stats design the `parity-one-stack` RFC keeps. Its second engine was dropped on
2026-12-24.)

The numbers already exist as data in the old path's outputs: `api-comparison.json`, the calls
skeleton totals, `convention-comparison.json` and the ledger files. The full job already uploads
`parity-outputs-<sha>` with `package-summary.json` (`.github/workflows/ci.yml:2917-2935`), on `push`
only. The scoped job (`:2949-2985`) uploads nothing.

## Acceptance criteria

- [ ] A new module writes `packages/parity/lib/output/parity-stats.v1.json` from the old path's existing output files: per-package api, privates and test rows, the two call totals, and the ledger rows. It reads outputs; it changes no existing module's output or printed text.
- [ ] A committed JSON Schema (`parity-stats.v1.schema.json`) pins the shape in the RFC: `version`, `sha`, `coverage` (`scope`, `packages`, `excluded` with reasons, per-gate `packages` and `enrollment` with an `enrollmentHash`), and `gates`.
- [ ] `coverage.packages` and `coverage.excluded` together equal the workspace's package list (tested).
- [ ] The full job gains one added step that writes the artifact and stages it into `parity-outputs-<sha>`; no existing step's command or name changes. The scoped job gains the same step with `scope: "scoped"` and uploads it under a different artifact name (`parity-stats-scoped-<sha>`).
- [ ] For each contract fixture's commit the artifact's values equal the contract suite's `ContractValues` (tested by building the artifact from the output files of a tree and comparing with the values parsed from that run's log).
- [ ] `stats-feed-pinned-to-the-parsers-trailmap-runs` still passes: the added step is classified as nothing.

## Definition of done

Renaming or re-wording an existing CI step, or changing a printed summary line, does not close this story and is out of its scope.

## Notes

The added step's `Run` command must not contain `api-compare/compare.ts`, `test-compare/compare.ts` or `bg-gates.mjs wait … test-compare`, or `classifyCompareStep` will classify it and overwrite a real step in the step map (`classify-compare-step.ts:5-8`).
