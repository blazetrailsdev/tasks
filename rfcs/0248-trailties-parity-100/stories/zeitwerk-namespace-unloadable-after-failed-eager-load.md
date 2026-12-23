---
title: "zeitwerk-namespace-unloadable-after-failed-eager-load"
status: in-progress
updated: 2026-12-23
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11766
claim: "2026-12-23T16:01:39Z"
assignee: "lower-trailties-test-missing-mark"
blocked-by: null
closed-reason: null
---

## Context

After one failed eager load, the main loader cannot load a namespaced constant again. Reproduced in
a `--mountable --api` plugin with `app/models/bukkits/admin.ts` and `app/models/bukkits/admin/thing.ts`
under `bin/trails build --watch` (trails#11738):

1. `thing.ts` throws at load. `main.eagerLoad()` rejects with that error, and `main.unload()` runs.
2. `thing.ts` is repaired. `main.setup()` then `main.eagerLoad()` rejects with
   `NameError: uninitialized constant Bukkits::Admin`, from `autoloadGet`'s closing `cref.get()`
   (`packages/zeitwerk/lib/core-ext/kernel.ts`), called by `actualEagerLoadDir`
   (`packages/zeitwerk/lib/loader/eager-load.ts`).

`BuildCommand` works around it by type-checking with the last prefixes it read
(`packages/trailties/lib/commands/build.ts`). Not checked: whether a development server's reload
hits the same state. Upstream's `unload` is in `vendor/zeitwerk`, `lib/zeitwerk/loader.rb`.

## Acceptance criteria

- The cause is found, and `setup` plus `eagerLoad` after a failed eager load and an `unload` loads
  every constant, an explicit namespace included.
- A zeitwerk test covers the sequence above and fails without the fix.
