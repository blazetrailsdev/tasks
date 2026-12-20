---
title: "dalli: port 12 missing tests from integration/test_pipelined_set.rb"
status: blocked
updated: 2026-12-20
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps:
  - port-dalli-protocol-layer-and-drop-memjs
deps-rfc: []
est-loc: 168
priority: null
pr: null
claim: "2026-12-20T15:20:53Z"
assignee: "dalli-api-protocol-connection-manager-3"
blocked-by: "Blocked on port-dalli-protocol-layer-and-drop-memjs (operator decision 2026-12-10 keeps Protocol::Meta and the socket layer out of the port; trails' dalli runs over memjs). These members (meta response parsing, ConnectionManager read/write buffers, Client#set_multi via write_multi_req) need that socket/meta layer; unblock when the operator approves porting it."
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 12 Ruby tests with no TS counterpart.

- `integration/test_pipelined_set.rb → integration/test-pipelined-set.test.ts`
  - sets multiple key-value pairs
  - sets with custom TTL
  - sets with raw mode
  - handles empty hash
  - handles large batch
  - works with get_multi round-trip
  - retries on a transient (retryable) network error and completes the write
  - raises Dalli::NetworkError on a terminal (non-retryable) network error
  - stores each value under its key
  - stores every good key and raises for on a single server
  - logs keys but not values for on a single server
  - stores every good key and raises for across servers

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
