---
title: "package-class-paths-seated-off-the-barrel"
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

`generated-class-paths-seated-off-the-barrel` moved ruby-compat's core class
paths into each class's own module (`classpaths.set(...)` beside the class, as
MRI's `Init_*` `rb_define_class` seats it), so a subpath entry such as
`dist/errno.js` answers `rbModName(Errno.ENOENT) === "Errno::ENOENT"`. The
other packages' tables are still loaded only by their barrel:
`packages/activesupport/lib/index.ts` has `import "./constants.generated.js";`,
and every package whose `constants.generated.ts` the generator
(`packages/parity/lib/api-compare/class-paths.ts`, `renderClassPaths`) writes
is reached the same way. `SUBPATH_EXPORT_TABLES` / `LAZY_DIRS` in that file
already give a per-file table to a module imported alone; the rest of a
package's subpath exports have none.

## Acceptance criteria

- A plain-node import of any one exported subpath of activesupport (and every
  other package with a `constants.generated.ts`) seats the class paths of the
  classes that subpath loads, without the barrel.
  A zero-import module (CLAUDE.md § "Call-time constant resolution") cannot seat
  itself. Its rows are seated by each module that imports it as a namespace, so
  importing it alone answers no path (operator ruling, 2026-12-04; trails#11130).
- `pnpm tsx scripts/boot-graph/measure.mts` does not raise any mark.
- `pnpm parity:class-paths --check` stays green.
