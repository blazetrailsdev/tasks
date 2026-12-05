---
title: "class-paths-seated-beside-each-class-per-package"
status: in-progress
updated: 2026-12-05
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11130
claim: "2026-12-05T01:41:24Z"
assignee: "class-paths-seated-beside-each-class-per-package"
blocked-by: null
closed-reason: null
---

## Context

Re-sizing of `package-class-paths-seated-off-the-barrel`, which was released
unbuilt. A package's class paths are seated only by its barrel
(`packages/activesupport/lib/index.ts:571`, `import "./constants.generated.js";`).
`SUBPATH_EXPORT_TABLES` / `LAZY_DIRS` in
`packages/parity/lib/api-compare/class-paths.ts:63-145` give a per-file table
module to a listed file only.

"Any exported subpath seats the classes it loads" covers every file a subpath
reaches transitively. One table module per class file roughly doubles the
modules loaded at app boot and raises the `scripts/boot-graph/measure.mts`
marks. The shape that meets both criteria is ruby-compat's: each class seats
its own path beside its declaration (`classpaths.set(...)`, as
`generated-class-paths-seated-off-the-barrel` did), and `renderClassPaths`
stops emitting the barrel table. That edits every class file in ~60 packages,
so it lands one package (or a few) per PR.

## Acceptance criteria

- The generator seats a package's class paths beside each class, and `--check`
  verifies them; activesupport converts first, the rest in follow-up slices.
- A plain-node import of any exported subpath of a converted package answers
  `rbModName` for the classes it loads, without the barrel.
  A zero-import module (CLAUDE.md § "Call-time constant resolution") cannot seat
  itself. Its rows are seated by each module that imports it as a namespace, so
  importing it alone answers no path (operator ruling, 2026-12-04; trails#11130).
- `pnpm tsx scripts/boot-graph/measure.mts` raises no mark; `pnpm parity:class-paths --check` stays green.
