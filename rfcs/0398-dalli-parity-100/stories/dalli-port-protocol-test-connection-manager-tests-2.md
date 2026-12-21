---
title: "dalli: port 23 missing tests from protocol/test_connection_manager.rb (part 2/3)"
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

- `protocol/test_connection_manager.rb → protocol/test-connection-manager.test.ts (part 2/3)`
  - fails on a value larger than max_response_bytes, skipping those that fit
  - keeps its place in a value or line across reads
  - reads into the empty held buffer itself, and reuses one string after that
  - waits only for a reply when a TLS write needs to read first
  - closes a connection holding replies that no request is waiting for
  - reads a held reply without waiting, and doesn't carry the wait to the next request
  - keeps each large value as it is and joins the small parts between them
  - keeps counting failures across a reconnect until a request succeeds
  - resets the count when a request completes
  - is false until the request in progress writes to the socket
  - is reset when a request starts or finishes
  - ignores writes made outside a request
  - is carried by the error raised for a failed request
  - defaults to false on an error raised without it
  - returns false initially
  - returns true after start_request!
  - returns false after finish_request!
  - sets request_in_progress to true
  - raises when request already in progress
  - sets request_in_progress to false
  - raises when no request in progress
  - resets the failure count
  - ends the request and keeps the failure count

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
