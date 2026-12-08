---
title: "trailmap: the stats to_prepare blocks return their promise so a reload is connected before the request runs"
status: draft
updated: 2026-12-08
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap#261 merged before its second review was addressed.
`config/initializers/stats-database.ts` registers a `toPrepare` block that
starts `prepareStatsConnection(...)` and drops the promise (`.catch(rethrow)`).
`config/initializers/stats-sync-database.ts` does the same with
`establishConnection`. On alpha0.8 the reloader DOES await a returned thenable:
`trailties/dist/application/finisher.js:73-74` (`run_prepare_callbacks` does
`await this.reloader.prepareBang()`), and `activesupport/dist/reloader.js:31-34`
(`toRun("after", () => this.constructor.prepareBang())`). So the request that
triggers a development reload can run before `Stats` is connected and its
schemas are warm. `rethrow` also throws from `queueMicrotask`, which takes down
the dev server instead of failing the request. Rails has the connection in
place when `to_prepare` returns (railties `lib/rails/application/finisher.rb:64-75`).

`rails/DEVIATIONS.md`'s "trails: prepare callbacks are not awaited" entry is
stale for the same reason. So is the "unawaitable" comment in `stats-sync-database.ts`.

The expected shape:

    toPrepare(() => { const warm = booted; booted = true; return prepareStatsConnection(constantize, undefined, warm); })

and `connectToStatsDatabase` becomes `await prepareStatsConnection()`, so that
it warms the autoloaded classes rather than the statically imported ones.

## Acceptance criteria

- Both stats `toPrepare` blocks return their promise, and neither uses `rethrow`.
- `connectToStatsDatabase` delegates to `prepareStatsConnection`. The file docblock no longer says that importing the file registers the connection.
- The stale DEVIATIONS.md entry is removed.
- A test in `test/models/stats-reload.test.ts` spies on `Stats.establishConnection` and delays it 50ms, then calls `await Trails.application.reloader.prepareBang()` and asserts that the work finished. This test fails when the block drops the promise, as verified on the closing branch of #261.
