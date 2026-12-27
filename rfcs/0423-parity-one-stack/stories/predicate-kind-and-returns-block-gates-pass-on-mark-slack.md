---
title: "The predicate-kind and returns-block gates fail on a mark above the measurement"
status: in-progress
updated: 2026-12-27
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11960
claim: "2026-12-27T17:40:00Z"
assignee: "alias-takes-its-targets-visibility-in-rails-api"
blocked-by: null
closed-reason: null
---

## Context

An only-shrink mark left above its measurement lets a regression of that size
pass. `parity:api:params`, `blocks`, `parents`, `arms:throws` and `arity` fail on
one through `staleMarkFailure` (`packages/parity/lib/api-compare/param-name-mark.ts`).
Two gates only print a line and exit 0:

- `parity:api:predicates`: `packages/parity/lib/api-compare/lint-predicate-kinds.ts:107`
- `parity:api:returns --gate`: the `for (const v of stale)` loop before
  "returns-block gate: OK" in `packages/parity/lib/api-compare/report-void-returns.ts`

Both hold one count per package, so `lint-ambiguous-parents.ts` is the shape to
copy: it passes `stale.map((v) => ({ ...v, dimension: "total" }))`.

## Acceptance criteria

- [ ] Both gates exit 1 on a mark above the measurement, naming their
      `--tighten` command, through `staleMarkFailure`.
- [ ] Any mark that is stale on `main` is tightened in the same PR.
- [ ] A test covers the stale arm of each gate and fails without the change.
