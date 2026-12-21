---
title: "dalli: port 17 missing tests from integration/test_thundering_herd.rb (part 1/2)"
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

- `integration/test_thundering_herd.rb → integration/test-thundering-herd.test.ts (part 1/2)`
  - returns value and recache status for existing key
  - returns nil value for non-existent key without vivify
  - vivifies on miss with N flag and returns won_recache
  - returns stale and lost_recache for second client during vivify
  - marks item as stale instead of deleting
  - formats meta_get with N flag
  - formats meta_get with R flag
  - formats meta_get with both N and R flags
  - formats meta_delete with I (stale) flag
  - formats meta_get with h (hit status) flag
  - formats meta_get with l (last access) flag
  - formats meta_get with u (skip LRU bump) flag
  - formats meta_get with all metadata flags combined
  - returns value and metadata for existing key
  - returns nil value for non-existent key
  - supports vivify_ttl option for thundering herd protection
  - keeps the vivify stub alive for a vivify_ttl over 30 days

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
