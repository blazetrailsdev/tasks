---
title: "rails-8-1-4-1-activerecord-connection-pool-thread-tests"
status: in-progress
updated: 2026-12-18
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: burn-down
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11545
claim: "2026-12-18T09:31:47Z"
assignee: "json-gem-coder-encoder"
blocked-by: null
closed-reason: null
---

## Context

`rails-8-1-4-1-activerecord-connection-pool` (trails#11464) and its follow-up,
`rails-8-1-4-1-activerecord-connection-pool-maintenance`, are done. At trails
`b721d14ceb`, `pnpm parity:test -- --missing` still reports these tests missing
from `packages/activerecord/test/cases/connection-pool.test.ts`.

`ConnectionPoolThreadTest` (`vendor/rails/v8.1.4.1/activerecord/test/cases/connection_pool_test.rb:1716`)
includes the shared `ConnectionPoolTests` module and overrides nine of its tests
with thread-specific versions (`:1750-2160`). The TS file has a
`ConnectionPoolThreadTest` describe (`connection-pool.test.ts:1762`) but none
of these overrides:

- `disconnect and clear reloadable connections are able to preempt other waiting threads` (`:1750`)
- `clear reloadable connections creates new connections for waiting threads if necessary` (`:1802`)
- `full pool blocks` (`:1826`)
- `removing releases latch` (`:1878`)
- `checkout fairness` (`:1904`)
- `checkout fairness by group` (`:1950`)
- `concurrent connection establishment` (`:2008`)
- `checkout queues behind maintenance connections` (`:2044`)
- `disconnect and clear reloadable connections attempt to wait for threads to return their conns` (`:2136`)

Also missing:

- The shared module's own `checkout queues behind maintenance connections` (`:1214`).
- `ConnectionHandlersShardingDbTest > establish connection using 3 levels config with integer keys`
  (`connection_adapters/connection_handlers_sharding_db_test.rb`). trails#11464
  called it unwritable because JS object keys are strings, but it is still
  reported missing rather than recorded.

## Acceptance criteria

- [ ] The nine `ConnectionPoolThreadTest` overrides and the shared
      `checkout queues behind maintenance connections` are ported.
- [ ] `establish connection using 3 levels config with integer keys` is ported
      (for example, with a `Map` or ruby-compat `Hash` config), or recorded as
      not ported with that reason so `parity:test` stops reporting it missing.
