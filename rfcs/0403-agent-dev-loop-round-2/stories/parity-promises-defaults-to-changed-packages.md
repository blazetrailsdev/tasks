---
title: "parity:promises lints the changed packages by default, in a pool"
status: in-progress
updated: 2026-12-22
rfc: "0403-agent-dev-loop-round-2"
cluster: gate-feedback
packages: [parity]
deps: []
deps-rfc: []
est-loc: 110
priority: null
pr: trails#11730
claim: "2026-12-22T23:33:16Z"
assignee: "parity-changed-ends-with-the-failing-gate"
blocked-by: null
---

## Context

`CLAUDE.md` ("Before you open the PR", step 9) says to run `pnpm parity:promises`. With no arguments, `packages/parity/lib/promise-count.ts` lints every package, one at a time, each in a new `tsx` process (`measure`). There are 94, at about 23s each, so a run takes about 35 minutes.

In the sample, 20 calls in 12 sessions name it and took 2.4h. 14 of them ran for 590s or more, and one showed an `OK`. `--changed <ref>` already exists and is what CI runs (`parity:promises:ci`).

`--changed` alone would not be enough. `changesEveryPackage` widens it to all 94 packages when the diff touches any tsconfig, the root `package.json`, the lockfile, `eslint/`, or any `promise-count-mark.json`. 94 of the 423 commits on trails `main` from 2026-12-07 to 2026-12-21 touch one of those, and `--tighten` itself writes a mark.

## Acceptance criteria

- [ ] With no arguments, the gate lints the packages that differ from the merge base with `origin/main`, uncommitted and untracked files included. `--all` lints every package.
- [ ] A local run never widens to every package by itself. When the diff touches a file in `changesEveryPackage`, it lints the changed packages, and says that CI lints them all and that `--all` does so locally.
- [ ] `parity:promises:ci` keeps the widening.
- [ ] Packages are linted in a bounded pool. The bound accounts for memory: one package peaked at 1.8 GB, and `activerecord` must be measured.
- [ ] The last line says how many packages were linted, and that the run was scoped.
- [ ] `parity:promises:ci`, `--only`, `--except` and `--tighten` keep their results. `--tighten` without a package name still covers every package.
- [ ] With one changed package of the size of thor or redis (about 23s each today), it finishes in under 30s, also when that package's mark or tsconfig changed. The PR body gives the time for `activerecord`, which has not been measured and is not held to that bound.
- [ ] `--all` finishes in under 9 minutes on the 24-core development host, so it fits in one tool call.
- [ ] `docs/parity-gates.md` describes the new default.
