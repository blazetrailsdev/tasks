---
title: "MemCacheStore drops Rails' serializer option and c.get options without receipts"
status: closed
updated: 2026-12-13
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11306
claim: "2026-12-09T20:00:52Z"
assignee: "active-support-rb-remaining-singletons"
blocked-by: null
closed-reason: "Delivered by trails#11329 (6f5b151c86, dalli port): MemCacheStore no longer uses memjs. On origin/main packages/activesupport/lib/cache/mem-cache-store.ts:85 sets _memCacheOptions.serializer = Marshal (mem_cache_store.rb:95) and :142 calls c.get(key, options). No operator ruling needed."
---

## Context

`MemCacheStore` (`packages/activesupport/lib/cache/mem-cache-store.ts`) differs from
`vendor/rails/v8.0.5.2/activesupport/lib/active_support/cache/mem_cache_store.rb` at two call sites that
carry no receipt:

- `initialize` sets `@mem_cache_options[:serializer] = Marshal` (`:95`). The port omits it because memjs's
  `serializer` option is a different protocol.
- `read_serialized_entry` calls `@data.with { |c| c.get(key, options) }` (`:189-192`). The port calls
  `c.get(key)` because memjs's second parameter is a callback.

## Acceptance criteria

- Converge both toward Rails: pass the options through, and set the serializer, wherever the memjs boundary
  can take them (see `mem-cache-store-async-over-npm-client`). Any arm that cannot converge carries a
  `@missingRailsCall` / `@missingRailsArgs` receipt at the call site.
