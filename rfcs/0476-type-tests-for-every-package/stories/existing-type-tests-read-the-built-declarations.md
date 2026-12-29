---
title: "The five existing type-test projects read the built declarations"
status: in-progress
updated: 2026-12-29
rfc: "0476-type-tests-for-every-package"
cluster: gates
packages: ["activerecord", "actionpack", "actionview", "rack", "trailties"]
deps: ["package-type-tests-read-the-built-declarations"]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12030
claim: "2026-12-29T17:35:34Z"
assignee: "existing-type-tests-read-the-built-declarations"
blocked-by: null
closed-reason: null
---

## Context

`activerecord`, `actionpack`, `actionview`, `rack` and `trailties` each have a block in `vitest.dx-tests.config.ts` and a `dx-tests/tsconfig.json` whose `paths` map `@blazetrails/*` to `lib/`. Their tests pass on the source, which can compile where the shipped `.d.ts` does not. `packages/activerecord/dx-tests/strong-parameters.test-d.ts:4` also imports `../lib/associations/has-one-association.js` by relative path, which removing `paths` does not change. The operator ruled on 2026-12-28 that they move to the built declarations.

## Acceptance criteria

- The five projects run through the shared harness and resolve `@blazetrails/*` through `exports`, with no `paths` to `lib/` and no relative import into a `lib/`.
- Their own config blocks and tsconfigs are deleted, except a setting a project needs, such as the `.tse` ambient module in `packages/actionview/dx-tests`.
- No assertion is dropped or loosened. One that fails on the built declarations is a fault in the declaration: fix it, or file a story.
- `packages/activerecord/virtualized-dx-tests` is out of scope: `type-tests-with-a-model-run-under-trails-tsc` moves it.
- The PR body gives the time `pnpm test:types` takes before and after.
