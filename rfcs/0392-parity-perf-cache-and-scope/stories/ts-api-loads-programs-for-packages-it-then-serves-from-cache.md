---
title: "ts-api-loads-programs-for-packages-it-then-serves-from-cache"
status: in-progress
updated: 2026-12-25
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11832
claim: "2026-12-25T00:14:33Z"
assignee: "parity-perf-measure-after-11780"
blocked-by: null
closed-reason: null
---

## Context

`parity-perf-measure-after-11780` asked for the time `ts-api` spends loading
programs and extracting to be measured apart. `extract-ts-api.ts` now prints both.
A new export in `packages/redis/lib/index.ts`, run on 4 cores with the extractor
seeing 4 CPUs, on 2026-12-24:

- 84.9s checking the cache and loading programs
- 50.1s extracting 4 packages (activesupport, actioncable, redis, rack-attack)
- 108 of 112 packages served from the cache

The shared machine had a load average above 100, so the ratio is the result, not
the seconds. trails#11780's own quieter run of the same edit took 35s in all.

The larger half is `serve` in `packages/parity/lib/api-compare/extract-ts-api.ts`:
`currentInputs` asks `programLoader().load` for a program whenever an ambient key
changed, and the packages it loads are then mostly served from the cache.

## Acceptance criteria

- [ ] The packages whose program is loaded for a change to `packages/redis/lib`
      are counted, with the key that made each one load.
- [ ] A program that cannot change a package's cached extraction is not loaded,
      or the measurement shows why each one must be.
- [ ] The line `extract-ts-api.ts` prints is quoted before and after, from the
      same machine, or from two `main` pushes with their run ids.
