---
title: "A type test that declares a model runs under trails-tsc"
status: in-progress
updated: 2026-12-29
rfc: "0476-type-tests-for-every-package"
cluster: type-checker-integration
packages: ["scripts", "activerecord", "activerecord-cli", "trailties"]
deps: ["package-type-tests-read-the-built-declarations"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12030
claim: "2026-12-29T17:35:37Z"
assignee: "type-tests-with-a-model-run-under-trails-tsc"
blocked-by: null
closed-reason: null
---

## Context

`pnpm test:types` compiles with plain `tsc`, which does not see the members `trails-tsc` adds from a model's static block. A test for a gem whose API is a model macro therefore cannot be written there.

`pnpm test:types:virtualized` does run `trails-tsc` (`packages/activerecord-cli/bin/trails-tsc.js`), on two projects named by hand: `packages/activerecord/virtualized-dx-tests` and `packages/trailties/virtualized-dx-tests`. Each tsconfig carries a long hand-kept `paths` list that maps `@blazetrails/*` to `lib/`.

## Acceptance criteria

- A package gets a `trails-tsc` type test by adding a file under one agreed name or directory in `packages/<pkg>/dx-tests`, and nothing else. A `db/schema.ts` beside it is passed as `--schema`.
- Those tests resolve `@blazetrails/*` through `exports` to the built `.d.ts`.
- The two existing virtualized projects run this way, and their `paths` lists are deleted. No assertion is dropped.
- A planted wrong assertion about a member that only `trails-tsc` declares fails the run.
- CI runs them when the package, one of its dependencies, or `activerecord-cli` changes.
