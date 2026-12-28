---
title: "trailties-package-layout-root-is-trails"
status: draft
updated: 2026-12-28
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`PACKAGE_LAYOUTS.trailties` (`packages/parity/lib/api-compare/constant-table.ts`) has `root: "Rails"`, while every path in trailties' constant tables starts with `Trails::`, the brand rename. `derivedConstantPath` therefore derives `Rails::...` for each trailties class. `parity:class-paths` seats the pairing's path, so no table is wrong, but a `--walk` run that meets a class no table holds yet would seat it under `Rails::`, and `constantResidue`'s `answered` check reads the misderived path. In a simulation the corrected root fixed 62 derivations.

## Acceptance criteria

- The `trailties` layout's root derives the paths its tables hold, `Trails::...`; so do any other layouts rooted in `Rails` (`controller-testing`) if their tables say so.
- `packages/parity/test/api-compare/constant-table.test.ts` covers a trailties class.
- No `constants*.generated.ts` changes, and `pnpm parity:class-paths --check` stays green.
