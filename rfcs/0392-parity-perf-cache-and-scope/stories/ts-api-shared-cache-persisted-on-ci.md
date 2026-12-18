---
title: "Persist the ts-api shared cache on CI with actions/cache"
status: in-progress
updated: 2026-12-18
rfc: "0392-parity-perf-cache-and-scope"
cluster: parity-perf-caching
packages: ["parity"]
deps: ["class-paths-residue-check-memoized-and-parallel"]
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11560
claim: "2026-12-18T19:19:08Z"
assignee: "post-compare-gates-full-lane-and-remaining"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/shared-cache.ts` keys each package's ts-api extraction on
its content (`hashParts`, `contentFingerprint`, `dependencyKey`, `CACHE_VERSION`
at :21) and stores it under `sharedCacheDir` (:44), anchored in `.git`. A CI
checkout has a fresh `.git`, so the `ts-api` bg-gates task
(`.github/workflows/ci.yml:2316`) re-extracts every package: 217s in run
50309740941, the head of the job's critical path.

Supersedes the ts-api half of `rails-comparison-critical-path-is-ts-api-and-eslint-excludes`
(`0127-fidelity-tooling-signals-and-hygiene`).

## Acceptance criteria

- [ ] An `actions/cache` restore of the shared cache directory before `ts-api`,
      with a prefix `restore-keys`; the save step runs only on push to `main`.
- [ ] The cache directory is overridable (env var) so CI can point it outside
      `.git`; local behavior is unchanged.
- [ ] On a PR touching one package, `ts-api` re-extracts only that package and
      its dependents, and takes under 30s; show it from the PR's own CI log.
- [ ] The PR body reports the saved cache's size.
- [ ] `ts-api.json` from a warm run equals a cold run's on the same tree.
