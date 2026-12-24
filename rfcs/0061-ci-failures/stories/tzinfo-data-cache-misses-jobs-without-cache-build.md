---
title: "Restore the tzinfo-data cache in every job that runs build:data"
status: in-progress
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: ["tzinfo"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11800
claim: "2026-12-24T13:44:36Z"
assignee: "playground-firefox-smoke-misses-visible-preview-heading"
blocked-by: null
closed-reason: null
---

## Context

On run 50905333165 attempt 1 (trails#11686), `Action Cable PostgreSQL Tests` failed in `pnpm -C packages/tzinfo build:data` before any test ran. `git clone https://github.com/tzinfo/tzinfo-data.git` got HTTP 403 on all five attempts, about 30 seconds in total. The rerun passed.

`tzinfo-data-clone-403-fails-build` (trails#10759) and `tzinfo-data-vendor-clone-is-uncached-network-in-every-build` (trails#10783) are both done. The retry works, but the cache does not reach this job: the `actions/cache` step for `vendor/tzinfo-data` is inside `.github/actions/cache-build/action.yml:70-74`, so only jobs that use `cache-build` restore it. These jobs in `.github/workflows/ci.yml` run `build:data` without it, so each makes a network clone on every run:

`lint` (:266), `promise-counts` (:304), `preflight` (:485-542), `virtualized-dx-type-tests` (:743), `leaf-tests` (:964), `actionpack-tests` (:1003, :1022), `system-tests` (:1044), `coverage` (:1217), `actioncable-redis-tests` (:1891), `actioncable-postgres-tests` (:1945), `schema-parity-trails` (:2875), `query-parity-trails` (:2982).

`perf.yml:55` and `playground.yml:81` run `build:data` too; check whether they restore the cache.

`ci.yml` is close to a size limit in the `changes` job, so one shared composite action is better than a cache step repeated per job.

## Acceptance criteria

- [ ] Every CI job that runs `build:data` restores `vendor/tzinfo-data` first, under the key `cache-build` uses, so a warm run makes no clone.
- [ ] A guard fails when a job runs `build:data` without restoring that cache.
