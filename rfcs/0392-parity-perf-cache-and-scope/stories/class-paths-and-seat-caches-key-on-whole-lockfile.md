---
title: "class-paths and constant-seat caches key on the whole lockfile"
status: in-progress
updated: 2026-12-26
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11881
claim: "2026-12-26T10:14:38Z"
assignee: "class-paths-and-seat-caches-key-on-whole-lockfile"
blocked-by: null
closed-reason: null
---

## Context

`trails#11842` stopped `ts-api` keying its cache by the whole of `pnpm-lock.yaml`. Two other caches still do, through `dependencyKey` (`packages/parity/lib/shared-cache.ts`):

- `nodeCache` in `packages/parity/lib/api-compare/class-paths.ts:113` folds it into the base of every `nodeRunKey`, so one changed line of one importer runs every `node` child of `class-paths --check` again.
- `seatCache` in `packages/parity/lib/api-compare/constant-table.ts:347` folds it into the key of every package's constant seats.

`lockfileKeys` (`packages/parity/lib/shared-cache.ts`) already splits the lockfile: `entryKey` covers everything but `importers`, plus what pnpm hoisted, and `importersKey(files)` covers the importers of the packages the given files sit in, and the root's. `nodeRunKey` already knows which packages a run can reach: `workspaceClosures` gives it the closure.

The cost of a lockfile change to these two caches has not been measured.

## Acceptance criteria

- [ ] Measure a warm `class-paths --check` before and after an edit confined to one leaf package's `importers` entry. If the edit costs no meaningful time, close this story with the numbers.
- [ ] A `node` run is replayed after a change to the `importers` entry of a package outside its closure, and runs again after one inside it or in the root.
- [ ] A package's constant seats are served after a change to another package's `importers` entry, unless what they read can depend on it.
- [ ] A `packages:` or `snapshots:` change still misses in both caches.
- [ ] A test covers each of these, and fails with `dependencyKey` put back.
