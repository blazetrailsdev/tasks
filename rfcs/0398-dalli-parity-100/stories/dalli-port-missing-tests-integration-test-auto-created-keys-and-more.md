---
title: "dalli: port 11 missing tests across 2 files"
status: blocked
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 154
priority: null
pr: null
claim: "2026-12-21T04:50:57Z"
assignee: "dalli-port-integration-test-thundering-herd-tests-1"
blocked-by: "Waits on port-dalli-protocol-layer-and-drop-memjs (itself blocked on an operator decision): these tests exercise Dalli::Protocol::Meta (RequestFormatter, mg/ma flags N/R/h/l/u/t, get_with_metadata, fetch_with_lock, get_multi_with_metadata, verify_reply_keys, ConnectionManager#read_line/sock), which the memjs binary-protocol backend cannot express. Unblock when the operator approves porting the protocol layer."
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
