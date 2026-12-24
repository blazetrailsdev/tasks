---
title: "promise-counts-narrow-triggers-and-split-rest-shard"
status: done
updated: 2026-12-24
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11795
claim: "2026-12-24T12:23:30Z"
assignee: "parity-perf-measure-after-11780"
blocked-by: null
closed-reason: null
---

## Context

The `Promise finding counts (rest)` job took 971–1,467s in 12 of the 25 green PR runs sampled on 2026-12-23 that ran the gate. When only changed packages are measured, a shard usually takes 1–3 minutes.

- `packages/parity/lib/promise-count.ts` `changesEveryPackage` returns true for any `tsconfig*.json`, any `promise-count-mark.json`, `package.json` and `pnpm-lock.yaml`, so one package's edit re-measures every package. `scripts/ci/pr-scope.sh` `promise_shards` widens the same way through `PROMISE_ALL_RE`; its self-test pins `packages/jwt/tsconfig.json` and `packages/jwt/parity/promise-count-mark.json` to every shard.
- trails#11782 changed `packages/trails-tsc/test/plugins/tse-stand-in.test.ts`, `packages/trails-tsc/tsconfig.test.json` and `vitest.config.ts`. Its `rest` shard measured 98 packages in 1,253s (run 51490629911).
- `lintJobs` allows `floor(cores / 3)` packages at once, which is 1 on a 4-core runner, and `rest` is every package outside `activerecord,actionpack,actionview,activesupport,trailties`.

## Acceptance criteria

- [ ] A package's own `promise-count-mark.json` or test-only tsconfig (e.g. `tsconfig.test.json`) re-measures only that package. The raised-mark check still covers every mark.
- [ ] A package's main `tsconfig.json` re-measures that package and the packages that depend on it, or the PR says why it must stay repo-wide. Root tsconfigs, the lockfile, the ESLint config and the rule sources still re-measure every package.
- [ ] `changesEveryPackage` and `pr-scope.sh` agree on what widens, and `pr-scope.sh --self-test` covers each case above.
- [ ] The `rest` shard is split into 3–4 shards balanced by measured time; every package falls in exactly one shard, and a new package lands in one without an edit.
- [ ] The PR reports job times before and after for a run that measures every package. Target: no promise shard above 480s.
