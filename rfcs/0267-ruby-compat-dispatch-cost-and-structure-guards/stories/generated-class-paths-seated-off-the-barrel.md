---
title: "Seat generated class-path tables without the package barrel"
status: in-progress
updated: 2026-12-03
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11048
claim: "2026-12-03T14:11:45Z"
assignee: "barrel-stops-loading-net-http"
blocked-by: null
closed-reason: null
---

## Context

Each package's generated class-path table (`lib/constants.generated.ts`, the one place outside ruby-compat that calls `defineConstants`) is loaded only by that package's barrel: `packages/ruby-compat/lib/index.ts` and `packages/activesupport/lib/index.ts:571` have `import "./constants.generated.js";`. RFC 0267 moves packages off the barrels, so a boot that imports only subpaths never seats those rows. trails#11032 found the same exposure for `TopLevel.ENV` and `Kernel.rand` and moved both seats into their defining modules.

A plain-node check of `dist/errno.js` + `dist/object.js` gives `rbModName(Errno.ENOENT) === "ENOENT"`, with or without the barrel. MRI answers `"Errno::ENOENT"` (`rb_mod_name`, `vendor/ruby/v3.3.11/variable.c`), so the table is either not reached for that class or not loaded. This needs tracing.

## Acceptance criteria

- ruby-compat's core class-path rows are seated on any entry point that loads one of the classes they name, not only through the barrel. For example, `classpath.ts` loads the generated module itself, or each class module seats its own row. The other packages' tables are `package-class-paths-seated-off-the-barrel`.
- A plain-node import of a single subpath (`dist/errno.js`) gives `rbModName(Errno.ENOENT) === "Errno::ENOENT"`.
- `pnpm tsx scripts/boot-graph/measure.mts` does not raise ruby-compat's count.
