---
title: "system-tests-log-cannot-expire-connection-from-rackup-thread"
status: in-progress
updated: 2026-12-30
rfc: "0470-app-testing"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12075
claim: "2026-12-30T16:48:36Z"
assignee: "the-listed-package-readmes-type-check"
blocked-by: null
closed-reason: null
---

## Context

The System Tests job log for trails#11266 (runs 48144852359 and 48159427892) shows, while the `system` project runs:

`[vite] Internal server error: Cannot expire connection, it is owned by a different thread: #<Thread:0x0000000000000000 run>. Current thread: #<Thread:0x000000000000000b@trails tp 001 packages/rackup/lib/handler/node.ts:101 run>.`

raised from `SQLite3Adapter.expire` (`packages/activerecord/lib/connection-adapters/abstract-adapter.ts:1081`) through `connection-pool.ts:581`. It failed no test in those runs and its originating test file was not identified; it appears a few seconds after the lexxy gallery file finishes. Rails' `AbstractAdapter#expire` raises this when a connection leased by one thread is checked in by another (`vendor/rails/v8.0.5.2/activerecord/lib/active_record/connection_adapters/abstract_adapter.rb`, `expire`).

## Acceptance criteria

- The request that raises is identified (which system test, which request) and the cause fixed: a request served on the rackup thread pool must not check in the connection the test's main thread leased for its fixture transaction.
- A full `pnpm vitest run --project system` logs no "Cannot expire connection".
