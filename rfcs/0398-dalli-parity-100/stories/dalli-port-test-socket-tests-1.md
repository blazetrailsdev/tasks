---
title: "dalli: port 19 missing tests from test_socket.rb (part 1/2)"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 266
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 19 Ruby tests with no TS counterpart.

- `test_socket.rb → test-socket.test.ts (part 1/2)`
  - returns true for unmodified TCPSocket on MRI Ruby 3.0+
  - returns false for Ruby < 3.0
  - caches the result
  - returns true for resolv-replace >= 0.2.0 which forwards keyword arguments
  - returns false for resolv-replace < 0.2.0 which does not forward keyword arguments
  - yields a socket when connection succeeds
  - bounds DNS resolution as well as the connect by the socket timeout
  - bounds DNS resolution by connect_timeout when provided
  - raises on connection timeout to non-existent server
  - uses connect_timeout when provided
  - falls back to socket_timeout when connect_timeout is not set
  - uses connect_timeout for the Timeout fallback
  - prefers connect_timeout over socket_timeout
  - falls back to socket_timeout
  - uses connect_timeout rather than socket_timeout for the connect
  - is set on a TCP socket
  - is set on a UNIX socket
  - lowers the idle time to 120 seconds by default
  - doesn't raise an idle time the host has set lower

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
