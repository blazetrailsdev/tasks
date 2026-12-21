---
title: "dalli: port 16 missing tests from integration/test_pipelined_get.rb (part 1/2)"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 224
priority: null
pr: null
claim: "2026-12-20T23:50:54Z"
assignee: "dalli-port-integration-test-network-tests-2"
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 16 Ruby tests with no TS counterpart.

- `integration/test_pipelined_get.rb → integration/test-pipelined-get.test.ts (part 1/2)`
  - supports pipelined get
  - supports pipelined get with keys containing Unicode or spaces
  - raises NetworkError when called before pipeline_response_setup
  - raises NetworkError when called after pipeline_abort
  - returns correct results via the fast path
  - returns correct results with raw mode
  - returns correct results with namespace
  - handles all misses
  - handles Unicode and space keys via fast path
  - still uses block-based get_multi via PipelinedGetter
  - retries on a transient (retryable) network error and returns the real result
  - raises Dalli::NetworkError on a terminal (non-retryable) network error
  - lets an exception raised by the block reach the caller, without retrying
  - returns every value and keeps the connection aligned when a key is long once base64-encoded
  - returns one entry per key, under the caller's key, for long and repeated keys
  - returns replies read while sending a large batch under the caller's keys

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
