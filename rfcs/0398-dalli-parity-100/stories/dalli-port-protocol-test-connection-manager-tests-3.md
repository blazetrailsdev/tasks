---
title: "dalli: port 22 missing tests from protocol/test_connection_manager.rb (part 3/3)"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 308
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 22 Ruby tests with no TS counterpart.

- `protocol/test_connection_manager.rb → protocol/test-connection-manager.test.ts (part 3/3)`
  - raises when no request in progress
  - sets request_in_progress to false without error
  - does not raise when no request in progress
  - returns true when server has never been down
  - returns false when down_retry_delay has not passed
  - returns true when down_retry_delay has passed
  - establishes a new connection after closing the old one
  - holds writes until flushed
  - sends a flush as one write of one string, joining mixed encodings as bytes
  - sends the buffer once it grows past the flush size
  - sends pending writes before reading a reply
  - discards pending writes, and closes only the file descriptor, in a forked child
  - discards pending writes when closed
  - returns false when pid is nil
  - returns false when pid matches current process
  - returns true when pid differs from current process
  - resets down info, but not the failure count
  - increments fail count
  - marks server down after max failures
  - returns the full buffer from a single read, binary-safe
  - raises and closes the dirty socket on a premature EOF (nil)
  - raises and closes the dirty socket on a short read (EOF mid-response)

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
