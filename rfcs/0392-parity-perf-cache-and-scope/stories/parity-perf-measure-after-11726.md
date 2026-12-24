---
title: "Measure ts-api on a redis-only or tzinfo-only main push after trails#11726"
status: done
updated: 2026-12-24
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps:
  - ts-api-cache-ambient-entry-module-misses-every-dependent
deps-rfc: []
est-loc: 0
priority: 2
pr: null
claim: "2026-12-23T22:46:53Z"
assignee: "parity-perf-measure-after-11726"
blocked-by: null
closed-reason: null
---

## Context

trails#11726 serves a `ts-api` extraction from the shared cache when it does not consult a changed declaration (`currentInputs`, `packages/parity/lib/api-compare/extract-ts-api.ts:274`). It left the third acceptance criterion of `ts-api-cache-ignores-unconsulted-declaration-changes` unshown, because it needs a `main` push after the merge (bd161f0ea0).

CI times before it: 99.5s on run 50987199681 (`packages/redis/lib`), 151.8s on run 51085780745 (`packages/tzinfo/lib/timezone.ts`).

Local times after it, 24 cores at load average about 30: redis 13s (4 of 98 packages re-extracted), tzinfo 27s (5 of 98). The tzinfo change also changed an import list, so 40-odd programs were loaded again on up to 8 workers (`programLoader`, `extract-ts-api.ts:543`); that used 153 CPU-seconds, so a CI runner with fewer cores may miss 30s.

The first `main` push after the merge re-extracts everything, because the extractor's schema token changed. Measure a later one.

## Acceptance criteria

- [ ] `ts-api` runs under 30s on a `main` push that changes only `packages/redis/lib` or `packages/tzinfo/lib`, cited with its run id and its count of packages served from the cache.
- [ ] If a push misses 30s, the cause is named from the log and fixed, or filed with the measurement.
