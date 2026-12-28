---
title: "The double-cast count gate covers every package"
status: draft
updated: 2026-12-28
rfc: "0000-type-tests-for-every-package"
cluster: gates
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`blazetrails/no-double-cast` is set to `warn` for the `lib/` of five packages (`eslint.config.mjs`: activerecord, actionpack, activesupport, activemodel, actionview). `pnpm parity:lint:counts` (`packages/parity/lib/eslint-count.ts`) then fails a file whose count is above its count on `main`. The other packages can add `as unknown as` freely. On 2026-12-28, `lib/` across all packages held 1,388.

`@typescript-eslint/no-explicit-any` is `off` for `packages/rack/{lib,test}` and `packages/thor/{lib,test}` in the same file, so those two have no gate for `any` either.

## Acceptance criteria

- `blazetrails/no-double-cast` is at `warn` for `packages/*/lib/**/*.ts`, so the count gate holds every package.
- `@typescript-eslint/no-explicit-any` is at `warn` for the `lib/` of `rack` and `thor`, held by the same gate.
- `blazetrails/no-explicit-any-disable` covers the same files as the two rules above.
- No cast is removed or reworded to land this: the gate compares with `main`, so there is no list to seed.
- A planted `as unknown as` in a package outside the first five fails `pnpm parity:lint:counts`.
