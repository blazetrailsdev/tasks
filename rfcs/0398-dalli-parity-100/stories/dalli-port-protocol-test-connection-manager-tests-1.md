---
title: "dalli: port 23 missing tests from protocol/test_connection_manager.rb (part 1/3)"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 322
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 23 Ruby tests with no TS counterpart.

- `protocol/test_connection_manager.rb → protocol/test-connection-manager.test.ts (part 1/3)`
  - bounds a stalled reply line and closes the connection
  - bounds a stalled value body and closes the connection
  - sets default options
  - merges custom options with defaults
  - waits for replies only with enforce_read_timeout, and never on CRuby
  - returns hostname:port for TCP sockets
  - returns just hostname for UNIX sockets
  - returns false when socket is nil
  - returns true when socket is present
  - closes the socket and resets state
  - handles socket close errors gracefully
  - does nothing when socket is nil
  - rejects sizes over the largest item memcached can store, and negative sizes
  - passes a byte limit to gets and returns a line that fits
  - closes the connection when a line runs past the limit without a CRLF
  - closes the connection when the stream ends partway through a line
  - reads a reply line whose CR and LF arrive in separate reads
  - reads them first and the rest from the socket, wherever the two meet
  - gives them to read_available first
  - applies the line limit of read_line to a line that ends on the socket
  - fails on a line past the limit, or one without CRLF
  - fails on more replies than request lines sent
  - counts the lines of a send that waited, and allows a byte each for the rest

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
