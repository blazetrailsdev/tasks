---
title: "ts-api-shared-cache-misses-unchanged-packages-on-ci"
status: in-progress
updated: 2026-12-21
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 1
pr: trails#11675
claim: "2026-12-21T16:25:32Z"
assignee: "ts-api-shared-cache-misses-unchanged-packages-on-ci"
blocked-by: null
closed-reason: null
---

## Context

`parity-perf-speed-test-after-rollout` measured the `ts-api` task on CI after the rollout. On the `main` push run 50672447778 (commit 4a97368855, one commit of `redis` work after the restored `parity-cache-0198da9719…` key), `extract-ts-api.ts` re-extracted 56 of 93 packages (only 37 print `(shared)`), including `arel`, `activerecord`, `activesupport` and `actionpack`, which the commit did not touch: the task ran 151.9s. On the one-package scoped PR run 50674188795 (`examples/chat`) it re-extracted 43 of 55 packages and ran 55.3s against the RFC target of < 30s.

Locally, a warm second run serves all 93 packages from the cache in about 5s, against 82s cold (`packages/parity/lib/api-compare/extract-ts-api.ts:528`, the `sharedCacheDir` / `readSharedFor` path at `:601`). So the miss is in what the shared key or the recorded read-set holds on CI (`dependencyKey`, `resolutionShape`, the read-set hashes of sibling `dist` declarations from the `build-v3` cache), not in the cache plumbing.

## Acceptance criteria

- [ ] The CI cause of the shared-cache misses for unchanged packages is named with evidence from a CI log.
- [ ] On a `main` push whose commit changes one package, `ts-api` serves every package outside that package's dependents from the shared cache.
- [ ] The `ts-api` task on a one-package PR runs in under 30s, measured with its run id.
