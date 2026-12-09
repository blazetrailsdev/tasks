---
title: "Type-check packages/activerecord/scripts so compiler-API changes fail the build"
status: in-progress
updated: 2026-12-09
rfc: "0125-typescript-7-ground-floor"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11293
claim: "2026-12-09T14:38:11Z"
assignee: "bump-ts7-nightly-for-typescript-eslint-tsgo-backend"
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord/scripts/materialize-model-declares.ts` and its test
`packages/activerecord/scripts/materialize-model-declares.test.ts` sit outside every
tsconfig project: `packages/activerecord/tsconfig.json` includes `["lib"]` and
`tsconfig.test.json` includes `["test"]`. In trails#11236 the typescript `7.1.1-rc` API made
`API#createSourceFile` return a `RetainedSourceFile` lease. `pnpm build` / `pnpm typecheck`
stayed green while five `createSourceFile` sites in the script (lines 58, 78, 216, 244, 634)
still read `sf.statements` off the lease. The breakage surfaced only as
`TypeError: sf.statements is not iterable` in the AR CI shards that run the test.

## Acceptance criteria

- `packages/activerecord/scripts/**` is type-checked by `pnpm typecheck`, through a
  `tsconfig` project the root `tsconfig.json` references or by widening an existing
  include, so a compiler-API change in that script fails the build.
- Any errors it surfaces are fixed in the same PR.
