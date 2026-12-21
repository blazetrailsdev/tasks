---
title: "dalli: port 30 missing tests across 3 files"
status: blocked
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps:
  - port-dalli-protocol-layer-and-drop-memjs
deps-rfc: []
est-loc: 420
priority: null
pr: null
claim: "2026-12-21T13:21:00Z"
assignee: "dalli-port-missing-tests-integration-test-cas-and-more"
blocked-by: "port-dalli-protocol-layer-and-drop-memjs (operator-blocked): test_defer_drain/test_encoding need Client#quiet, defer_drain, drain_deferred_responses, set_multi, append/prepend over the meta protocol; test_failover needs multi-server kill/restart harness. memjs-backed lib/protocol/base.ts has none of these."
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 30 Ruby tests with no TS counterpart.

- `integration/test_defer_drain.rb → integration/test-defer-drain.test.ts`
  - defers the drain for quiet writes and reconciles before the next read
  - coalesces many quiet mutations across separate quiet blocks
  - reconciles pending quiet writes before a non-quiet mutation that reads a response
  - does not corrupt the response stream when a quiet write errors
  - supports quiet deletes with deferred flushing
  - drains pending responses explicitly via drain_deferred_responses
  - clears the pending flag so the next read requires no implicit drain
  - is a no-op to drain_deferred_responses when nothing is pending
  - still drains at the end of the block when defer_drain is off
  - drains only the server a later request goes to
  - pipelines set_multi across servers without a per-key round-trip under defer_drain
- `integration/test_encoding.rb → integration/test-encoding.test.ts`
  - supports Unicode values
  - supports Unicode keys
  - supports keys with an embedded NUL byte, distinct from a similar key without one
  - supports keys with a non-NUL control byte (e.g. ESC), distinct from a similar key without one
  - returns binary and Unicode keys with the caller's encoding
  - stores raw UTF-16 values as their bytes
  - keeps earlier quiet writes when a later value is UTF-16
  - appends and prepends UTF-16 values as their bytes
  - writes binary values with a non-ASCII routing token
  - set_multi stores UTF-8, binary and UTF-16 values together
- `integration/test_failover.rb → integration/test-failover.test.ts`
  - not lead to corrupt sockets
  - silently reconnect if server hiccups
  - reconnects if server idles the connection
  - handle graceful failover
  - handle them gracefully in get_multi
  - handle graceful failover in get_multi
  - stats it still properly report
  - returns one result per server when all are alive
  - flushes the live server and raises when the servers are

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
