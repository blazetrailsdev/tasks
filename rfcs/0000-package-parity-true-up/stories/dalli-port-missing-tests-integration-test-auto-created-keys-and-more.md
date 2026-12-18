---
title: "dalli: port 11 missing tests across 2 files"
status: ready
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 154
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 11 Ruby tests with no TS counterpart.

- `integration/test_auto_created_keys.rb → integration/test-auto-created-keys.test.ts`
  - creates counters that memcached names by their base64 key
  - ignores replies for keys that were not requested, with verify_reply_keys
  - checks reply keys only when asked to
- `integration/test_cache_result.rb → integration/test-cache-result.test.ts`
  - returns a CacheResult for a hit
  - returns a CacheResult for a miss
  - passes through return_hit_status/return_last_access/return_ttl_remaining
  - reports a tombstoned item as stale rather than missing
  - returns a Hash of CacheResult for the keys found
  - reports a tombstoned item as stale rather than missing
  - returns an empty hash for no keys
  - forwards req_options to #get_multi_with_metadata

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
