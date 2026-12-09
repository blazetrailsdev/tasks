---
title: "MemCacheStore drops Rails' serializer option and c.get options without receipts"
status: blocked
updated: 2026-12-09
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
blocked-by: "Operator decision: memjs's serializer option (a serialize(opcode,value,extras) protocol) cannot take Rails' Marshal (mem_cache_store.rb:95), and memjs Client#get's 2nd param is a callback, not options (:198). Neither site is flagged by parity:api:calls/calls:args, and a @missingRailsArgs get receipt reports STALE, so the AC's 'receipt at each site' conflicts with the gate. Needs a ruling: close PERMANENT, or a gate change so the receipt is admitted (trails#11306)."
closed-reason: null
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
