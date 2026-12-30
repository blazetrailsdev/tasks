---
title: "flipper: port CacheBase and the ActiveSupport cache adapter"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-adapters
packages: ["flipper"]
deps: ["flipper-guard-adapters"]
deps-rfc: []
est-loc: 480
priority: null
pr: trails#12092
claim: "2026-12-30T21:07:27Z"
assignee: "flipper-chain"
blocked-by: null
closed-reason: null
---

## Context

`cache.fetch` takes an awaited block in trails.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/adapters/cache_base.rb` (178 lines)
- `lib/flipper/adapters/active_support_cache_store.rb` (88 lines)
- `lib/flipper-active_support_cache_store.rb` (1 lines)
- `spec/flipper/adapters/cache_base_spec.rb` (19 lines, 2 examples)
- `spec/flipper/adapters/active_support_cache_store_spec.rb` (353 lines, 104 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] Cached values round-trip through `MemoryStore` and `RedisCacheStore`,
      the `Set` values included.
