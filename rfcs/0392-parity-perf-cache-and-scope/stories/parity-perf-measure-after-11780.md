---
title: "Measure ts-api on a redis-only or tzinfo-only main push after trails#11780"
status: claimed
updated: 2026-12-24
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: "2026-12-24T17:44:44Z"
assignee: "parity-package-publishes-and-matches-the-monorepo"
blocked-by: null
closed-reason: null
---

## Context

trails#11780 keys a module that holds a `declare module` or `declare global` block by its blocks alone (`ambientSurface`, `packages/parity/lib/api-compare/consulted-declarations.ts`), and records a read of its own declarations through `SourceFile.locals`. `parity-perf-measure-after-11726` is closed, and nothing measures the result on CI.

Local runs on 4 cores of a shared 24-core machine still miss its 30s target:

- trails#11731's `packages/tzinfo/lib` diff: 103 of 108 packages served, 39s (52 served and 154s before). tzinfo, activesupport, et-orbi, fugit and pagy were extracted again.
- A new export in `packages/redis/lib/index.ts`: 104 of 108 served, 35s. redis, activesupport, actioncable and rack-attack were extracted again.

Two costs remain, and neither was timed apart: the extraction of those packages, and the programs loaded without a checker because an ambient key changed (`currentInputs` and `programLoader`, `packages/parity/lib/api-compare/extract-ts-api.ts`).

The first `main` push after trails#11780 (88cb971c2a) extracts everything, because the extractor's schema token changed. Measure a later one.

## Acceptance criteria

- [ ] `ts-api` is timed on a `main` push after trails#11780 that changes only `packages/redis/lib` or `packages/tzinfo/lib`, cited with its run id and its count of packages served from the cache.
- [ ] If it takes 30s or more, the time spent loading programs and the time spent extracting are measured apart, and the larger is fixed or filed with the measurement.
