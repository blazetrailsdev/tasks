---
title: "The double-cast count gate covers every package"
status: in-progress
updated: 2026-12-29
rfc: "0476-type-tests-for-every-package"
cluster: gates
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#12030
claim: "2026-12-29T17:35:44Z"
assignee: "double-cast-count-covers-every-package"
blocked-by: null
closed-reason: null
---

## Context

`blazetrails/no-double-cast` is set to `warn` for the `lib/` of five packages (`eslint.config.mjs`: activerecord, actionpack, activesupport, activemodel, actionview). `pnpm parity:lint:counts` (`packages/parity/lib/eslint-count.ts`) then fails a file whose count is above its count on `main`. The other packages can add `as unknown as` freely. On 2026-12-28, `lib/` across all packages held 1,388.

`@typescript-eslint/no-explicit-any` is `off` for `packages/rack/{lib,test}` and `packages/thor/{lib,test}` in the same file, so those two have no gate for `any` either. The `thor` block also covers `packages/trailties/{lib,test}`, whose `lib/` has about 12 uses, and the later `warn` block does not list `trailties`.

`blazetrails/no-explicit-any-disable` is an `error` rule that `eslint-count.ts` does not count. The `lib/` of 14 packages holds 48 `eslint-disable … no-explicit-any` directives (`mail` and `inertia` 11 each), so extending it as an `error` would turn them red.

## Acceptance criteria

- `blazetrails/no-double-cast` is at `warn` for `packages/*/lib/**/*.ts`, so the count gate holds every package.
- `@typescript-eslint/no-explicit-any` is at `warn` for the `lib/` of `rack`, `thor` and `trailties`, held by the same gate.
- `blazetrails/no-explicit-any-disable` is added to `RULES` in `eslint-count.ts` and is at `warn` for `packages/*/lib/**/*.ts`. It stays at `error` where it is one today.
- No cast or directive is removed or reworded to land this: the gate compares with `main`, so there is no list to seed.
- A planted `as unknown as` in a package outside the first five fails `pnpm parity:lint:counts`.
