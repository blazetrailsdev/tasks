---
title: "Playground declarations ship only files reachable from app imports"
status: in-progress
updated: 2026-11-30
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#10927
claim: "2026-11-30T00:04:32Z"
assignee: "activestorage-root-import-before-engine-memoizes-unprefixed-blob-table"
blocked-by: null
closed-reason: null
---

## Context

trails#10875 strips comments from the playground type checker's declarations (`examples/browser-sqlite/scripts/declarations.ts`, `slim`). The built `_trails-declarations-*.js` chunk went from 7.5 MB to 4.9 MB. `declarationFiles()` still ships every `.d.ts` under each reachable package's `dist/`, including modules that no `PACKAGE_NAMES` entry point exports.

## Acceptance criteria

- `declarationFiles()` includes only the `.d.ts` files reachable from the `PACKAGE_NAMES` entry points through their `import` / `export ... from` / `/// <reference>` edges (resolve with `ts.preProcessFile` and the package `exports` maps), plus TypeScript's lib files.
- The playground smoke test (`scripts/smoke.mjs`) still reports its `.ts` and `.tse` type-error warnings, and restoring each file clears them.
- The PR body records the built chunk size before and after.
