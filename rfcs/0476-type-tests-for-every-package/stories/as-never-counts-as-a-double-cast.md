---
title: "A file's count of casts to never cannot rise"
status: in-progress
updated: 2026-12-30
rfc: "0476-type-tests-for-every-package"
cluster: never-types
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12084
claim: "2026-12-30T19:36:04Z"
assignee: "normalizes-rescue-from-and-deprecation-callbacks-infer-their-parameter"
blocked-by: null
closed-reason: null
---

## Context

`eslint/no-double-cast.mjs` reports `x as unknown as T`, and `pnpm parity:lint:counts` (`packages/parity/lib/eslint-count.ts`, `RULES`) holds each file's count at or below its count on `main`. `x as never` discards the same checks with one cast, is assignable to every parameter, and nothing counts it.

Lines with `as never` under `packages/`:

| Date       | All   | Outside tests |
| ---------- | ----- | ------------- |
| 2026-07-01 | 252   | 53            |
| 2026-09-01 | 546   | 103           |
| 2026-11-15 | 1,361 | 253           |
| 2026-12-15 | 1,249 | 201           |
| 2026-12-30 | 1,756 | 273           |

Blanking the casts at trails `b4a4ce85df` and building shows that up to 1,517 hide a real mismatch: 258 in shipped code and 1,259 in tests. (60 of the 1,517 were kept without a check, because an error in their file could not be tied to one cast.) The test ones are mostly partial mocks and deliberately invalid input, so counting tests would mostly add noise. In shipped code they are loose host types.

## Acceptance criteria

- A cast to `never`, or to an array or `Record` of it, counts in `packages/*/lib/**/*.ts` and is held by `pnpm parity:lint:counts`. Extend `no-double-cast` with its own message, or add a rule; either way `x as never as T` counts once.
- Tests are not counted.
- `never` in a type position other than a cast does not count.
- No cast is removed or reworded to land this: the gate compares with `main`.
- A planted `as never` in a package's `lib/` fails `pnpm parity:lint:counts`.
- `docs/parity-gates.md` and the "Counting" part of RFC 0476 name it.
