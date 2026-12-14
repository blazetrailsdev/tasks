---
title: "rack-attack: read Dalli and Redis off TopLevel, drop the _Dalli and _Redis statics"
status: draft
updated: 2026-12-13
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["rack-attack"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11393 removed `DalliProxy._ConnectionPool` (an invented static with a
`@noRailsEquivalent PERMANENT` receipt): `handle?` now reads
`TopLevel.ConnectionPool`, which is Ruby's `defined?(::ConnectionPool)`. Two
statics of the same shape remain, though both gems already seat themselves:

- `packages/rack-attack/lib/attack/store-proxy/dalli-proxy.ts:24`, `static _Dalli`,
  read by `isHandle`, `rescuing` and `MemCacheStoreProxy.isHandle`
  (`mem-cache-store-proxy.ts:17`). `packages/dalli/lib/index.ts` does
  `TopLevel.Dalli = Dalli`.
- `packages/rack-attack/lib/attack/store-proxy/redis-proxy.ts:27`, `static _Redis`,
  read by the constructor, `isHandle` and `rescuing`.
  `packages/redis/lib/index.ts` does `TopLevel.Redis = Redis`.
- `packages/rack-attack/lib/attack.ts:70,73`: `loadPath.dalli` and `loadPath.redis`
  exist to write those statics.

Rails reads the top-level constants
(`vendor/rack-attack/v6.8.0/lib/rack/attack/store_proxy/dalli_proxy.rb:10,15,17,72`,
`redis_proxy.rb:10,18,64`, `mem_cache_store_proxy.rb:10-12`). A client the
application has loaded without going through `loadPath` is defined in Ruby
and reads as undefined here.

## Acceptance criteria

- `_Dalli` and `_Redis` and their receipts are deleted. Each read is
  `TopLevel.Dalli` / `TopLevel.Redis`, at the same point as in the Ruby body.
- `loadPath.dalli` and `loadPath.redis` only import their package.
- The members the proxies need (`Dalli.Client`, `Dalli.DalliError`,
  `Redis.VERSION`, `Redis.BaseConnectionError`) are read off the seated
  constant. `Dalli` has both; `Redis` (`packages/redis/lib/redis.ts`) has neither
  yet, so `packages/redis` seats them, as the gem nests them.
- `cache.trails.test.ts`'s "wraps a dalli client set before the dalli entry was
  awaited" still covers the unloaded case, through `TopLevel`.
- `packages/rack-attack/CLAUDE.md` no longer says peers are seated on their proxy.
