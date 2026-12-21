---
title: "dalli: port 20 missing tests across 4 files"
status: blocked
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 280
priority: null
pr: null
claim: "2026-12-21T04:50:57Z"
assignee: "dalli-port-integration-test-thundering-herd-tests-1"
blocked-by: "Waits on port-dalli-protocol-layer-and-drop-memjs (itself blocked on an operator decision): these tests exercise Dalli::Protocol::Meta (RequestFormatter, mg/ma flags N/R/h/l/u/t, get_with_metadata, fetch_with_lock, get_multi_with_metadata, verify_reply_keys, ConnectionManager#read_line/sock), which the memjs binary-protocol backend cannot express. Unblock when the operator approves porting the protocol layer."
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 20 Ruby tests with no TS counterpart.

- `integration/test_fiber_concurrency.rb → integration/test-fiber-concurrency.test.ts`
  - does not leave the connection dirty when a non-StandardError aborts a request
  - cleans up when @sock.close itself is interrupted by a second non-StandardError
  - does not tear down a pipelined_get when called from inside a rescue clause
- `integration/test_fork_safety.rb → integration/test-fork-safety.test.ts`
  - automatically reconnects after fork
  - does not resend buffered quiet writes when a forked child closes the client
  - leaves the parent TLS session usable after a forked child closes the client
- `integration/test_get_multi_with_metadata.rb → integration/test-get-multi-with-metadata.test.ts`
  - returns value, cas and stale for each key found
  - omits keys that were not found
  - returns an empty hash when nothing is found
  - returns an empty hash for no keys
  - reports a tombstoned item as stale rather than missing
  - yields key and metadata when given a block, returning nil
  - strips the namespace from returned keys
  - returns values unmarshalled in raw mode
  - handles keys requiring base64 encoding
  - raises with server(s)
  - raises with a block with server(s)
  - round-trips non-string values
- `integration/test_idle_connection.rb → integration/test-idle-connection.test.ts`
  - reconnects before a request that is not safe to send twice
  - reconnects without counting a failure toward socket_max_failures

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
