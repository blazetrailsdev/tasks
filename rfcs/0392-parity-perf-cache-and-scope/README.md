---
rfc: "0392-parity-perf-cache-and-scope"
title: "Parity runs fast, only against changes, and from a cache"
status: closed
created: 2026-12-18
updated: 2026-12-26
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

# RFC 0392 — Parity runs fast, only against changes, and from a cache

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

**Prior art.** `0127-fidelity-tooling-signals-and-hygiene` had the story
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

Baselines are from 2026-12-18 (run 50309740941 and a local 24-core run). The
"after" column is from 2026-12-20 (`main` push run 50672447778, scoped PR run
50674188795, and a local 24-core run).

| story                                             | measure                                   | before |    target | after                                                                       | follow-up                                             |
| ------------------------------------------------- | ----------------------------------------- | -----: | --------: | --------------------------------------------------------------------------- | ----------------------------------------------------- |
| `class-paths-residue-check-memoized-and-parallel` | local `class-paths --check` wall time     |   547s |     < 60s | 57s, then 63s warm (CI task 116s, was 264s)                                 | `class-paths-check-warm-run-reuses-results`           |
| `ts-api-shared-cache-persisted-on-ci`             | CI `ts-api` task, one-package PR          |   217s |     < 30s | 55s (run 50674188795: 43 of 55 packages re-extracted)                       | `ts-api-shared-cache-misses-unchanged-packages-on-ci` |
| `post-compare-gates-share-one-process`            | gate-phase CPU-seconds, whole-surface run |    TBD | -60 CPU-s | wall 58s to 97s (post-compare 47s; receipt audit 20s to 40s)                | `gate-phase-cpu-regressed-after-post-compare`         |
| `eslint-gates-use-content-cache`                  | warm CI `rails-private` task              |   147s |     < 15s | 141s on a `main` push with the cache restored; 1.7s scoped; 6.6s local warm | `eslint-cache-reuses-unchanged-files-across-commits`  |
| `narrow-parity-changed-global-inputs`             | units rerun after a parity test-only edit |    all |         0 | 0 (`parity:changed`: no unit to compare)                                    |                                                       |
| `scope-ci-comparison-to-changed-packages`         | comparison job, one-package PR            |   644s |    < 300s | 181s (scoped job, run 50674188795)                                          |                                                       |

The whole-surface `Rails API/Test Comparison` job on a `main` push ran 470s
(run 50672447778), against 644s before. Its critical path is `ts-api` (152s,
no cross-commit reuse for 56 of 93 packages), then `API comparison`, `calls`,
`Post-compare gates` and `Receipt audit gate`; the `class-paths` (116s) and
`rails-private` (141s) background tasks end with it.

Stats: the parity outputs of run 50672447778 cover all 90 packages, and the
trailmap job-log parsers read the same steps and the same per-package rows as
run 50309740941, plus the new `omniauth-rails-csrf-protection`. The scoped job
is named `Rails API/Test Comparison (scoped)`, and the stats sync reads only
the exact name `Rails API/Test Comparison`, which runs only on the full
surface. A cold and a warm `ts-api` and `rails-private` run on one tree give
identical output.

### `ts-api` after trails#11780

Measured on `main` pushes, whole-surface `Rails API/Test Comparison` job
(2026-12-24 to 2026-12-26). The < 30s target is met.

| commit                  | run         | `packages/*/lib` changed | served  | checking the cache and loading programs | extracting | `ts-api` task |
| ----------------------- | ----------- | ------------------------ | ------- | --------------------------------------- | ---------- | ------------: |
| b8a7a515a1 trails#11861 | 51845193264 | `redis`                  | 121/122 | 19.1s (61 programs)                     | 3.4s (1)   |         26.8s |
| 6ec0a4fc01 trails#11892 | 51991809555 | `pagy`                   | 126/127 | 2.7s (0 programs)                       | 6.3s (1)   |         14.7s |

The first redis-only push after trails#11780 (4ff3e1caf5, run 51679479021) took
230.9s and served nothing. It restored the cache of 11fdbb1c77, and
trails#11819 changed `pnpm-lock.yaml` between the two; the whole lockfile was
in every entry's key until trails#11842. On the redis push, loading programs is
the larger cost and leaves 3s below the target.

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
