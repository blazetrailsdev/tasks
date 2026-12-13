---
title: "rack-attack-dalli-proxy-uses-connection-pool-gem"
status: in-progress
updated: 2026-12-13
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11393
claim: "2026-12-13T13:50:04Z"
assignee: "rack-attack-dalli-proxy-uses-connection-pool-gem"
blocked-by: null
closed-reason: null
---

## Context

`Rack::Attack::StoreProxy::DalliProxy.handle?`
(`vendor/rack-attack/v6.8.0/lib/rack/attack/store_proxy/dalli_proxy.rb:9-19`)
asks `defined?(::ConnectionPool) && store.is_a?(::ConnectionPool)` and then
`store.with { |conn| conn.is_a?(::Dalli::Client) }`. That is the connection_pool
gem, which trails now ports as `@blazetrails/connection-pool` (v3.0.3), and
ActiveSupport's `MemCacheStore` / `RedisCacheStore` already build their pools with it.

The trails port still reaches npm `generic-pool` instead:

- `packages/rack-attack/lib/attack.ts:75-76`: `loadPath.connection_pool` imports `generic-pool`.
- `packages/rack-attack/lib/attack/store-proxy/dalli-proxy.ts:1,29,45-53`: the
  `_ConnectionPool` seat is typed as `generic-pool`, the check is
  `store instanceof ConnectionPool.Pool`, and the block is `Pool#use`, where Rails uses `with`.
- `packages/rack-attack/package.json` keeps `generic-pool` as a devDependency only for this.

## Acceptance criteria

- `loadPath.connection_pool` imports `@blazetrails/connection-pool`. `handle?` is
  `store instanceof ConnectionPool && await store.with((conn) => conn instanceof Dalli.Client)`,
  line for line with `dalli_proxy.rb:9-19`.
- Every `use` in `dalli-proxy.ts` is `with`, as in Rails. The `@noRailsEquivalent`
  on `_ConnectionPool` is re-checked.
- `generic-pool` is removed from `packages/rack-attack/package.json` and from the lockfile
  if nothing else depends on it.
- rack-attack's dalli-proxy specs pass against a pooled Dalli client built with
  `new ConnectionPool(...)`.
