---
title: "AR SQLite shard 2 OOM: leaked pools re-enter connect via checkVersion and vitest serializes pool graphs"
status: in-progress
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11392
claim: "2026-12-13T02:19:58Z"
assignee: "adapter-lock-fallback-thread-arm-and-overlap"
blocked-by: null
closed-reason: null
---

## Context

"Active Record SQLite Tests (2)" (`scripts/ci/ar-non-isolated-cases.sh 2/3`, `VITEST_SHARD_DURATIONS=sqlite3`) intermittently dies with a V8 heap OOM and then `ERR_IPC_CHANNEL_CLOSED`. When the fork dies, vitest writes no JSON report, so the isolated re-run never happens. Failing runs: 48455037051, 48451253792, 48450784493, 48445485153 and 48586149732. The last one already had #11323's reaper `Thread#kill` fix, so that fix alone does not stop the crash.

Local repro hits about 2 runs in 3:
`NODE_OPTIONS="--max-old-space-size=1200" VITEST_SHARD_DURATIONS=sqlite3 AR_SPLIT=cases pnpm vitest run packages/activerecord/ --project activerecord --shard=2/3`
At 1200 MB the burst shows up as 38–76 failed files instead of an OOM.

Mechanism, captured with an `--import` unhandledRejection logger:

- In one worker, 33–70+ rejections fire within milliseconds, each `SQLite3::IOException: disk I/O error: SELECT sqlite_version(*)`. They come from pools that earlier files left alive on database files that are now gone.
- Each rejection carries a recursive stack: `getDatabaseVersion` → `queryValue` → `withRawConnection` (`_rawConnection === null`) → `connectBang` → `verifyBang` → `reconnectBang` → `attemptConfigureConnection` → `configureConnection` → `checkVersion` → `PoolConfig#serverVersion` (`pool-config.ts:44`) → `getDatabaseVersion` → …
- Vitest serializes each unhandled error by walking its properties. The error's `connectionPool` drags in the whole pool → adapter → type graph. The heap snapshot held 577 MB of properties and about 135k copies of strings like `Function<castValue>`.

In Rails, `configure_connection` runs on an already-open raw connection, so `check_version` → `server_version` → `get_database_version` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/pool_config.rb:39-41`) can never re-enter connect. Reverting #11315's lock change did not remove the burst (4 of 5 runs still failed).

## Acceptance criteria

- Find what leaves the pools alive and what wakes them all at once.
- Find why `_rawConnection` is null inside `getDatabaseVersion` during `configureConnection`, and converge the connect path so `checkVersion` runs against the connection being configured, as Rails does.
- The shard 2 repro above passes 5/5 locally with no `sqlite_version` rejection burst.
