---
title: "reaper-test-times-out-in-shared-fork"
status: draft
updated: 2026-12-10
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

In the `AR_SPLIT=cases` shared-fork pass on SQLite shard 2, two tests in `packages/activerecord/test/cases/reaper.test.ts` time out: "connection pool starts reaper" (`:119`) and "reaper works after pool discard" (`:137`). An example is run 48582898758, job "Active Record SQLite Tests (2)". The test checks out a connection inside a `newConnInThread` child (`reaper.test.ts:48`), calls `child.exit()`, and waits for the 0.0001 s reaper to return it. The reaper never does, so `waitForConnIdle` runs out the 5 s test timeout. The file passes in isolation. trails#11331 contains this by listing the file in `AR_ISOLATED_CASES` (`vitest.config.ts`).

trails#11331 removed one candidate cause by converging the tick on Rails: `Reaper.mutex` is no longer held across every pool's `reap` / `flush`. Whether that ends the timeouts is not yet known, because the file is isolated on that branch.

A single-fork local run of shard 2's first 431 files does not reproduce the timeout. Earlier files' leftovers (an open transaction, a `null` reading pool config) fail 94 suites, `reaper.test.ts` included, before any test runs.

The intermittent shard 2 OOM (`FATAL ERROR: Ineffective mark-compacts`, `ERR_IPC_CHANNEL_CLOSED`) has twice come right after the file that sorts just before `reaper.test.ts`: the first CI OOM and the first local reproduction. It is not yet tied to this cause.

## Acceptance criteria

- The cause is found and fixed, so both tests pass in the `cases` shared-fork pass.
- The `reaper.test.ts` entry is removed from `AR_ISOLATED_CASES`.
