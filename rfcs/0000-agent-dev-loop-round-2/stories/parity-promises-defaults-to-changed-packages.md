---
title: "parity:promises lints the changed packages by default, in a pool"
status: draft
updated: 2026-12-21
rfc: "0000-agent-dev-loop-round-2"
cluster: gate-feedback
packages: [parity]
deps: []
deps-rfc: []
est-loc: 110
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`CLAUDE.md` ("Before you open the PR", step 9) says to run `pnpm parity:promises`. With no arguments, `packages/parity/lib/promise-count.ts` lints every package, one at a time, each in a new `tsx` process (`measure`). There are 94, at about 23s each, so a run takes about 35 minutes.

In the sample, 20 calls in 12 sessions name it and took 2.4h. 14 of them ran for 590s or more, and one showed an `OK`. `--changed <ref>` already exists and is what CI runs (`parity:promises:ci`).

## Acceptance criteria

- [ ] With no arguments, the gate lints the packages that differ from the merge base with `origin/main`, uncommitted and untracked files included. `--all` lints every package.
- [ ] Packages are linted in a bounded pool. The bound accounts for memory: one package peaked at 1.8 GB, and `activerecord` must be measured.
- [ ] The last line says how many packages were linted, and that the run was scoped.
- [ ] `parity:promises:ci`, `--only`, `--except` and `--tighten` keep their results. `--tighten` without a package name still covers every package.
- [ ] With one changed package it finishes in under 30s. `docs/parity-gates.md` describes the new default.
