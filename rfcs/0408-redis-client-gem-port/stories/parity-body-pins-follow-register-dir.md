---
title: "Body pins follow a package's registerDir like the other registers"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11846
claim: "2026-12-25T02:45:37Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

A package row in `parity.config.ts` may set `registerDir`, the directory that holds its registers (`packageRegisterDir`, `packages/parity/lib/config.ts:741`). The call-mismatch baselines and marks follow it. The body pins do not: `packages/parity/lib/api-compare/body-pins.ts` spells `parity/` in four places.

- `:89` `MANIFEST_PATHS`, the pathspecs `lint-bump-ledger.ts` diffs.
- `:92` `manifestFile`, where a pin is written.
- `:98` `manifestFiles`, which shards are read.
- `:374` `loadManifestAt`, which shards are read at a revision.

So a package that sets `registerDir` keeps its other registers there and its pins in `parity/body-pins.json`. trails#11792 made the messages name the path really written (`bodyPinsLabel`, `api-compare/config.ts:208`) and left the location alone. No package in trails sets `registerDir`, so this shows only in a consumer repository.

This is tooling with no Rails counterpart.

## Acceptance criteria

- The four places take the directory from `packageRegisterDir`, so pins sit beside the package's other registers.
- `bodyPinsLabel` is deleted, and its callers use `registerLabel`. Trails' messages do not change.
- `packages/parity/test/one-gem.test.ts`, or a unit test beside it, pins and reads back with a `registerDir` set.
- In trails no shard moves.
