---
title: "eslint-cache-reuses-unchanged-files-across-commits"
status: draft
updated: 2026-12-20
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`parity-perf-speed-test-after-rollout` measured the `rails-private` eslint gate. On the whole-surface `main` push run 50672447778 it ran 141.4s with the `parity-cache-0198da9719…` cache restored (target < 15s; baseline 147s). `packages/parity/lib/eslint-cache.ts:1-13` keys the cache directory by every input, "the files it lints" included, so a commit that changes any linted file names a new directory and ESLint's `--cache-strategy content` starts empty: a whole-surface run on `main` never reuses the previous commit's per-file results. Locally, cold is 78s and warm on an unchanged tree is 6.6s, with the same output. The scoped PR run 50674188795 ran it in 1.7s only because it lints one unit.

## Acceptance criteria

- [ ] A whole-surface run on a commit that changes one package reuses the previous commit's per-file ESLint results for files whose inputs did not change.
- [ ] The `rails-private` task on such a `main` push runs in under 15s, measured with its run id.
- [ ] A changed manifest, rule or config still invalidates every result it can affect.
