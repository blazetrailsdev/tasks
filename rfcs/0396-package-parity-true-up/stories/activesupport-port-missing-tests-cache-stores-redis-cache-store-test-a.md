---
title: "activesupport: port 12 missing tests across 3 files"
status: in-progress
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: activesupport-tests
packages:
  - "activesupport"
deps: []
deps-rfc: []
est-loc: 168
priority: null
pr: trails#11580
claim: "2026-12-19T19:25:58Z"
assignee: "activesupport-api-missing-inflector-inflections-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package activesupport --missing --cached` on trails `3d2c9df2a7` reports these 12 Ruby tests with no TS counterpart.

- `cache/stores/redis_cache_store_test.rb → cache/stores/redis-cache-store.test.ts`
  - fetch multi uses redis mget
  - fetch multi with namespace
  - write expires at
  - write with unless exist
  - increment ttl
  - increment expires in
  - decrement ttl
  - decrement expires in
  - fetch caches nil
  - skip_nil is passed to ActiveSupport::Cache
- `cache/stores/mem_cache_store_test.rb → cache/stores/mem-cache-store.test.ts`
  - clear also clears local cache
- `core_ext/range_ext_test.rb → core-ext/range-ext.test.ts`
  - step on time with zone

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package activesupport --missing` no longer lists any of them.
