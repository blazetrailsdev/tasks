---
title: "parity:changed fails on a stale dead-port mark and on a grown ESLint count, as CI does"
status: in-progress
updated: 2026-12-30
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12047
claim: "2026-12-30T00:15:39Z"
assignee: "dead-port-gate-caches-its-parse-per-file"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:changed --full` is the check the pre-push hook requires, and it passed twice on trails#11960 where CI then failed:

- **A stale dead-port mark.** `lint-dead-ports.ts` runs `staleMarks` only when `scope === null` (`packages/parity/lib/api-compare/lint-dead-ports.ts:623`), because a scoped manifest lacks ancestors in other packages. `parity:changed` always runs it per package, so a mark left above the count is first seen by the "Rails API/Test Comparison" job. The PR left `activerecord-test-support` at 3 with 0 measured.
- **ESLint violation counts.** `parity:lint:counts` (`packages/parity/lib/eslint-count.ts`) is not in the plan of `packages/parity/lib/changed.ts`. The PR added one `blazetrails/no-double-cast` in `packages/actionpack/lib/action-dispatch/middleware/session/abstract-store.ts`. ESLint shows that rule as a warning, so only the "Lint (rest)" job failed.

There is no Rails counterpart: this is repo tooling.

## Acceptance criteria

- [ ] `pnpm parity:changed` runs the ESLint count gate over the changed files against the merge base, and fails where the CI job would.
- [ ] A dead-port mark above the whole-tree count fails `pnpm parity:changed --full`, or the command says in its summary that stale dead-port marks were not checked.
- [ ] A test covers each of the two cases.
- [ ] The time each addition costs is stated in the PR.
