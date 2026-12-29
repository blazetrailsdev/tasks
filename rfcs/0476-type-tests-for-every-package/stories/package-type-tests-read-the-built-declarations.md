---
title: "Type tests run for any package, against its built declarations"
status: in-progress
updated: 2026-12-29
rfc: "0476-type-tests-for-every-package"
cluster: gates
packages: ["scripts"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12030
claim: "2026-12-29T17:35:31Z"
assignee: "package-type-tests-read-the-built-declarations"
blocked-by: null
closed-reason: null
---

## Context

`vitest.dx-tests.config.ts` lists five projects by hand, one per package. Each has its own `dx-tests/tsconfig.json`, whose `paths` map `@blazetrails/*` to `lib/` (`packages/rack/dx-tests/tsconfig.json`). A new package needs a config block, a tsconfig and a mapping for each dependency. The tests also read the source, which can compile where the shipped `.d.ts` does not: `packages/rack-contrib/lib/contrib/cookies.ts` had a line-comment `@ts-expect-error` that `tsc` drops from the declaration (`docs/porting/override-arity.md`, "Override signature on the static side").

## Acceptance criteria

- A package gets type tests by adding `packages/<pkg>/dx-tests/<name>.test-d.ts` and nothing else: no config block and no tsconfig of its own.
- Those tests resolve `@blazetrails/*` through each package's `exports` to the built `.d.ts`, with no `paths`.
- The harness fails a type test that imports from a `lib/` by relative path. `packages/activerecord/dx-tests/strong-parameters.test-d.ts` does so today and is exempt until `existing-type-tests-read-the-built-declarations` fixes it.
- The five existing projects still run, and their tests still pass.
- A planted wrong assertion in a new package's test fails `pnpm test:types`.
- CI builds before it runs them, and runs them when a package that has type tests, or one of its dependencies, changes (`dx-types` in `scripts/ci/plan.mjs`).
