---
rfc: "0000-parity-perf-cache-and-scope"
title: "Parity runs fast, only against changes, and from a cache"
status: draft
created: 2026-12-18
updated: 2026-12-18
owner: "@deanmarano"
packages:
  - parity
clusters:
  - parity-perf-hot-loops
  - parity-perf-caching
  - parity-perf-scope
related-rfcs:
  - "0127-fidelity-tooling-signals-and-hygiene"
  - "0061-ci-failures"
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — Parity runs fast, only against changes, and from a cache

## Summary

Dean's goal: parity should be fast, run only against what changed, and reuse a
cache. Today the whole-surface "Rails API/Test Comparison" job takes about 11
minutes on main, and one local `class-paths --check` takes 9 minutes. This RFC
removes the serial hot loop in `class-paths`, persists the existing content-keyed
caches on CI, folds the post-compare gates into one process, adds an eslint
cache, and scopes CI comparison to changed packages.

## Motivation

Measured 2026-12-18:

- CI run 50309740941 on main: job "Rails API/Test Comparison" took 644s
  (14:05:09 to 14:15:53). The critical path is `ts-api` extraction (217s), then
  `class-paths --check` (265s), both bg-gates tasks in `.github/workflows/ci.yml`
  (lines 2316 and 2339). Off that path: `rails-private` eslint 147s,
  `test-compare` 91s.
- Locally, `pnpm exec tsx packages/parity/lib/api-compare/class-paths.ts --check`
  takes 9m07s on 24 cores, with user time about equal to wall time: one core
  works, 23 idle.
- `class-paths.ts` `checkConstantResidue` (:1583) loops 78 packages serially, at
  about 4.4s each. `rubyAnswered` (:1427) and `topLevelRubyConstants` (:1401)
  each re-read and `JSON.parse` the 56MB `rails-api.json` (about 0.9s) through
  `readJson` (:317) on every call.
- About 25 post-compare gates each start `pnpm exec tsx` (about 1s, against 0.16s
  for plain node) and parse `ts-api.json` (127MB, 1.4s), often `rails-api.json`
  too.
- `packages/parity/lib/shared-cache.ts` already keys ts-api extraction on
  content, but anchors it in `.git` (`sharedCacheDir`, :44), so every CI run
  starts cold.

**Prior art.** `0127-fidelity-tooling-signals-and-hygiene` has the draft story
`rails-comparison-critical-path-is-ts-api-and-eslint-excludes` (2026-09-30),
which names caching `ts-api.json` and the eslint generator outputs as
candidates. The stories `ts-api-shared-cache-persisted-on-ci` and
`eslint-gates-use-content-cache` here supersede it with measured targets.
`0061-ci-failures` `class-path-gate-runs-serially-in-rails-comparison`
(done, trails#11353) moved class-paths off the compare's chain; it did not
touch the per-package loop, which has since grown to 265s.

## Design

### 1. Hot loops (cluster `parity-perf-hot-loops`)

Memoize manifest parses and git revisions in `class-paths.ts`, then run the
per-package residue work concurrently. Fold the ~25 post-compare gates into one
node process that loads each manifest once.

### 2. Caches (cluster `parity-perf-caching`)

Persist the ts-api shared cache and an eslint `--cache-strategy content` cache
via `actions/cache`. Save only on `main`; restore by prefix on PRs. Every key is
on content, so a stale restore costs a miss, never a wrong verdict. Each cache
reports its size in the PR that adds it, to stay well inside the repository's
`actions/cache` quota alongside the existing build and vendor caches.

### 3. Scope (cluster `parity-perf-scope`)

Drive CI comparison from `parity:changed`'s `plan` (`changed.ts:78`), running the
whole surface on `main` and whenever a `SHARED_PACKAGES` member or
`packages/parity` changes. Narrow `GLOBAL_INPUTS` so a local pass survives an
unrelated edit to the parity tooling. A red on `main` caused by a scoped PR is a
`0061-ci-failures` story like any other main red, and the main run's log names
the failing units.

## Non-goals

- **Changing any gate's verdict:** every story here is speed only; a gate's
  output on the same tree must not change.
- **Faster Ruby extraction:** already cached on CI (trails#8294).

## Alternatives considered

- **More CI cores:** `class-paths` uses one core, so more cores do not help it.
- **Dropping gates from PR CI outright:** loses the per-unit check on the
  packages a PR touches. `scope-ci-comparison-to-changed-packages` keeps that
  check and moves only the whole-surface backstop to `main`.
- **A remote cache service (Nx/Turbo):** a new dependency and service for what
  `actions/cache` and the existing content keys already provide.

## Rollout

1. `class-paths-residue-check-memoized-and-parallel`,
   `narrow-parity-changed-global-inputs`
2. `ts-api-shared-cache-persisted-on-ci`, `eslint-gates-use-content-cache`,
   `post-compare-gates-share-one-process`
3. `scope-ci-comparison-to-changed-packages`

## Verification

Baselines are from 2026-12-18 (run 50309740941 and a local 24-core run).

| story                                             | measure                                   | before |    target |
| ------------------------------------------------- | ----------------------------------------- | -----: | --------: |
| `class-paths-residue-check-memoized-and-parallel` | local `class-paths --check` wall time     |   547s |     < 60s |
| `ts-api-shared-cache-persisted-on-ci`             | CI `ts-api` task, one-package PR          |   217s |     < 30s |
| `post-compare-gates-share-one-process`            | gate-phase CPU-seconds, whole-surface run |    TBD | -60 CPU-s |
| `eslint-gates-use-content-cache`                  | warm CI `rails-private` task              |   147s |     < 15s |
| `narrow-parity-changed-global-inputs`             | units rerun after a parity test-only edit |    all |         0 |
| `scope-ci-comparison-to-changed-packages`         | comparison job, one-package PR            |   644s |    < 300s |

The `post-compare-gates-share-one-process` baseline is measured in that story's
PR before the change.

## Open questions

None open.

## Decisions

1. **PR CI skips the whole-surface comparison when only unshared packages
   change** (operator, 2026-12-18): PRs should be as light as possible; a
   broken `main` is fixed on `main`. The full run stays on push to `main` and on
   any change to a shared package or `packages/parity`.

## Changelog

- 2026-12-18: initial RFC
- 2026-12-18: operator decided PR CI scopes comparison to changed packages
