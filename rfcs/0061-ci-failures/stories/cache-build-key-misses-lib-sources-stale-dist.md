---
title: "cache-build-key-misses-lib-sources-stale-dist"
status: in-progress
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 1
pr: trails#11391
claim: "2026-12-13T03:00:37Z"
assignee: "repo-checks-runs-tool-own-suites-on-package-only-prs"
blocked-by: null
closed-reason: null
---

## Context

`.github/actions/cache-build/action.yml:47` keys the shared workspace build cache on `hashFiles('packages/**/src/**', 'tsconfig*.json', 'packages/*/tsconfig*.json', 'pnpm-lock.yaml')`. Almost every package keeps its source in `lib/` (`rootDir: "lib"` in 83 of 84 package tsconfigs), so `packages/**/src/**` matches only `packages/website/src`. In practice the key changes only when a tsconfig or the lockfile changes, so a hit can restore a `dist/` that is weeks of merges old.

`tsc --build` recompiles changed sources against the restored `tsconfig.tsbuildinfo`, but it never deletes the outputs of removed or renamed modules. An import of a deleted module can therefore still resolve and type-check against a stale `.d.ts`/`.js` in a job that restored the cache. That is a false green.

The action's header (`action.yml:13-19`) says "a stale dist can never be restored onto changed source". That is false while the key misses `lib/`.

This came up in review of trails#11342 (story `website-docs-build-doubled-after-every-package-api-reference`). That PR restores the cache, restore-only, in the CI Website job and in `website-preview.yml`, and not in `pages.yml`.

## Acceptance criteria

- The key hashes every package's compiled source (`packages/*/lib/**` alongside `packages/**/src/**`), or orphaned outputs are removed after a restore. Either way, a restored `dist/` can no longer carry outputs for sources that no longer exist.
- The header comment in `action.yml` matches what the key actually does.
- Measure the hit rate and `pnpm build` time across the consumer jobs before and after, and put the numbers in the PR body.
