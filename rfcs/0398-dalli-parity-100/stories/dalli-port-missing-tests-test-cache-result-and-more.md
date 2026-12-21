---
title: "dalli: port 25 missing tests across 2 files"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 25 Ruby tests with no TS counterpart.

- `test_cache_result.rb → test-cache-result.test.ts`
  - exposes value and cas
  - is a hit, not a miss
  - is not stale
  - did not win or lose a recache race
  - has no hit-status/last-access/ttl-remaining metadata unless requested
  - is frozen
  - is a miss, not a hit
  - has a nil value
  - is stale but not a miss
  - still exposes the last-known value
  - exposes won_recache
  - exposes lost_recache
  - passes through hit_before, last_access, and ttl_remaining when present
  - rejects a result that is both a miss and stale
  - treats miss, stale, won_recache, and lost_recache as false when absent from the hash
- `test_client_options.rb → test-client-options.test.ts`
  - not warn about valid options
  - does not mutate the hash passed in
  - accepts a frozen options hash
  - is not affected by later changes to the hash passed in
  - default to localhost:11211
  - accept comma separated string
  - accept array of servers
  - raises error when servers is a Hash
  - accepts Integers in range, and false for keepalive_idle
  - rejects : when the client is created

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
