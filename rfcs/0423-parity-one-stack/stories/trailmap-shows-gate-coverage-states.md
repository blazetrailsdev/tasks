---
title: "trailmap-shows-gate-coverage-states"
status: in-progress
updated: 2026-12-25
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trailmap#293
claim: "2026-12-25T03:15:17Z"
assignee: "arity-pool-compares-a-getter-with-a-dependency-homonym"
blocked-by: null
closed-reason: null
---

## Context

This is a PR in the **trailmap** repo. Its package pages read trails'
`package-summary.json`. A package outside a gate's enrollment reads `0` or blank there,
the same as one that is enrolled and clean, or one whose gate did not run. Story
`package-summary-schema-pin-and-coverage-states` added the missing fact to the file, in
`packages/parity/lib/package-summary.ts` (`coverageOf`, `CoveredGate`) and
`packages/parity/lib/package-summary.schema.json`, and the trails site shows it
(`covered`, `packages/website/src/lib/parity.ts`).

Every existing field is unchanged. The new ones:

```json
{
  "scope": "full | scoped",
  "packages": [
    {
      "coverage": {
        "<gate>": {
          "state": "enrolled | not-enrolled | not-run",
          "enrollment": "string | null"
        }
      }
    }
  ]
}
```

- `<gate>` is each of `callMismatchesExclude`, `callArgsBaseline`, `rubyCompatBaseline`,
  `extraSurface` (for `marks.extraSurfaceNovel` and `marks.extraSurfaceTotal`), `sends`,
  `params`, `predicates`, `api` and `tests`.
- `enrollment` names what enrolls a package: a gate of the package configs (`paramNames`),
  or a `vendor/sources.ts` field (`compareApi`). `sends` has none.
- `extraSurface` enrolled with a `null` mark is a package pinned at 0 with no row.
- A summary written before this has neither field.

## Acceptance criteria

- [ ] A trailmap package page shows `not enrolled` or `not run` where it showed `0` or blank for that reason, and keeps every other figure.
- [ ] A summary without `coverage` renders as it does today.
- [ ] A summary with `scope: "scoped"` is not stored as a full one.
- [ ] A test covers the three states and the older file.
