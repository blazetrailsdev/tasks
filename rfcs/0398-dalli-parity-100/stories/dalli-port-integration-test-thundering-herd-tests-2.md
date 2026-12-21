---
title: "dalli: port 17 missing tests from integration/test_thundering_herd.rb (part 2/2)"
status: blocked
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 238
priority: null
pr: null
claim: "2026-12-21T04:50:57Z"
assignee: "dalli-port-integration-test-thundering-herd-tests-1"
blocked-by: "Waits on port-dalli-protocol-layer-and-drop-memjs (itself blocked on an operator decision): these tests exercise Dalli::Protocol::Meta (RequestFormatter, mg/ma flags N/R/h/l/u/t, get_with_metadata, fetch_with_lock, get_multi_with_metadata, verify_reply_keys, ConnectionManager#read_line/sock), which the memjs binary-protocol backend cannot express. Unblock when the operator approves porting the protocol layer."
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 17 Ruby tests with no TS counterpart.

- `integration/test_thundering_herd.rb → integration/test-thundering-herd.test.ts (part 2/2)`
  - raises ArgumentError for a non-Integer vivify_ttl without closing the connection
  - raises ArgumentError for a non-Integer recache_ttl without closing the connection
  - supports recache_ttl option for early recache
  - returns hit status when requested
  - returns last access time when requested
  - supports skip_lru_bump option
  - does not include optional metadata fields when not requested
  - returns the remaining TTL when requested
  - returns -1 as the remaining TTL for an item stored without an expiry
  - reports a miss for a key that does not exist
  - does not report a stored value as a miss
  - distinguishes a stored nil from a miss
  - regenerates value on cache miss
  - returns cached value without calling block
  - requires a block
  - works with complex values
  - only allows one client to regenerate

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
