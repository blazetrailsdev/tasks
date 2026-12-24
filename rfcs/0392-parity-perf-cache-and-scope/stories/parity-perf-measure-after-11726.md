---
title: "Measure ts-api on a redis-only or tzinfo-only main push after trails#11726"
status: blocked
updated: 2026-12-23
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps:
  - ts-api-cache-ambient-entry-module-misses-every-dependent
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: "2026-12-23T22:46:53Z"
assignee: "parity-perf-measure-after-11726"
blocked-by: "Waits for a main push that changes only packages/redis/lib or packages/tzinfo/lib and runs the Rails API/Test Comparison job, or for the operator to accept a dalli push as the evidence. As of 2026-12-23 (main b42d37f75a) none has: e655c6ecbf (trails#11734, the redis candidate, also moves pnpm-lock.yaml) was cancelled before any job, run 51235882927. Nearest comparable: run 51375838026 (trails#11754, packages/dalli/lib only) ran ts-api in 20.6s, 100/104 packages served. The one tzinfo push that finished, run 51235301147 (trails#11731, also packages/date/lib), missed: 117.9s, 43/101; causes fixed in trails#11749 and filed as ts-api-cache-ambient-entry-module-misses-every-dependent."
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
