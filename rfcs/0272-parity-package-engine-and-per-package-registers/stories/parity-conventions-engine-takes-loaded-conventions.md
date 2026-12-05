---
title: "parity-conventions-engine-takes-loaded-conventions"
status: done
updated: 2026-12-05
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11160
claim: "2026-12-05T16:09:19Z"
assignee: "parity-conventions-engine-takes-loaded-conventions"
blocked-by: null
closed-reason: null
---

## Context

From trails#11141 review (finding 6). `packages/parity/lib/conventions.ts`
reads its tables with a static `import parityConfig from
"../../../parity.config.js"`, so every engine function that consults a table
(`rubyFileToTs`, `rubyMethodToTs`, `isScopedSkip`, `applyTokenRenames`,
`explainConventions`, …) answers for trails' config, whichever config
`parity api` loaded. The module is synchronous and imported by ESLint rules
(`packages/parity/eslint/{rails-deprecated-jsdoc,expected-fixtures,no-q-suffix-predicate}.mjs`)
and `scripts/build-rails-tosql-manifest.ts`, so an async `loadParityConfig`
cannot sit under it. A fixture config compares only because its names collide
with no trails table row.

## Acceptance criteria

- The engine's table-reading functions take the conventions they read
  (a `ParityConventions` argument or a bound instance built from a loaded
  config); `compare.ts#main` / `extract-ts-api.ts#main` pass the loaded
  config's.
- `@blazetrails/parity/conventions` keeps its current exports for ESLint and
  `scripts/`, bound to the trails config.
- A fixture config with its own `scopedSkipGroups` row changes the fixture's
  compare result in a test.
- Every gate reports the same counts.
