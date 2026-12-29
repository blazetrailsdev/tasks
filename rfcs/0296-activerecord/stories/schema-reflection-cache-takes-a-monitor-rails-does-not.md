---
title: "activerecord: SchemaReflection#cache runs under a synchronize Rails does not have"
status: closed
updated: 2026-12-28
rfc: "0296-activerecord"
cluster: null
packages:
  - "activerecord"
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: "2026-10-10T02:09:38Z"
assignee: "enum-private-enum-body-is-a-line-for-line-port"
blocked-by: null
closed-reason: "PERMANENT: Operator ruling 2026-12-28. The synchronize in SchemaReflection#cache stays, because loadCache is awaited and two cold callers would each store a cache. Recorded in packages/activerecord/CLAUDE.md, 'Schema reflection peeks at a warm cache'. Merged in trails#11996."
---

## Context

Left by trails#8729. Rails' `SchemaReflection#cache`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/schema_cache.rb:106-108`) is

    def cache(pool)
      @cache ||= load_cache(pool) || empty_cache
    end

with no lock. The port (`packages/activerecord/lib/connection-adapters/schema-cache.ts`, `SchemaReflection#cache`)
runs the same `||=` inside ruby-compat's `synchronize`, keyed on the reflection, because `loadCache` is awaited:
a bare `||=` reads `_cache` before the await and writes after it, so two concurrent cold callers would each
store and return a different `SchemaCache`, and the synchronous peek (`loadedCache`) would read whichever landed
last. The `synchronize` call is one Rails does not make. `pnpm parity:api:arms:throws` does not file it, and a
`@inventedArm synchronize` receipt on it reads as stale, so the call carries no tag today.

`schema-cache.trails.test.ts` ("two concurrent cold cache calls answer the same SchemaCache") pins the behaviour.

## Acceptance criteria

- [ ] `SchemaReflection#cache` is `return (this._cache ||= (await this.loadCache(pool)) || this.emptyCache())`
      with no `synchronize` around it, with cold callers kept from racing somewhere Rails' shape allows
      (for example the reflection is always warmed before a pool is handed out), or the limit is ruled
      permanent by the repo owner and recorded in `packages/activerecord/CLAUDE.md`.
- [ ] The concurrent cold-call test still passes.
