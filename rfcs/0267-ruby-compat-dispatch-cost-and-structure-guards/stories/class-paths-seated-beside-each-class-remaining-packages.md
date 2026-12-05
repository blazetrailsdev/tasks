---
title: "class-paths-seated-beside-each-class-remaining-packages"
status: in-progress
updated: 2026-12-05
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11152
claim: "2026-12-05T13:09:18Z"
assignee: "class-paths-seated-beside-each-class-remaining-packages"
blocked-by: null
closed-reason: null
---

## Context

trails#11130 added `SEATED_PACKAGES` to `packages/parity/lib/api-compare/class-paths.ts` and converted activesupport. For a package in that set, the generator writes each entry-graph row as a `defineConstants` block at the end of the class's own module, and the barrel `constants.generated.ts` is removed. Every other package with a `constants.generated.ts` (activemodel, activerecord, arel, actionpack, actionview, …) is still seated only through its barrel's `import "./constants.generated.js"`.

## Acceptance criteria

- Each remaining package is added to `SEATED_PACKAGES`, a few per PR. For each one, run `pnpm parity:class-paths`, drop the barrel import, and run `pnpm tsx scripts/package-size/side-effects.ts --write`.
- A plain-node import of any exported subpath answers `rbModName` for the classes it loads.
  A zero-import module (CLAUDE.md § "Call-time constant resolution") cannot seat
  itself. Its rows are seated by each module that imports it as a namespace, so
  importing it alone answers no path (operator ruling, 2026-12-04; trails#11130).
- `pnpm tsx scripts/boot-graph/measure.mts` raises no mark, and `pnpm parity:class-paths --check` stays green.
