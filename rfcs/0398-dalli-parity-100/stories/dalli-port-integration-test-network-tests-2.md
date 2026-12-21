---
title: "dalli: port 24 missing tests from integration/test_network.rb (part 2/2)"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 336
priority: null
pr: null
claim: "2026-12-20T23:50:54Z"
assignee: "dalli-port-integration-test-network-tests-2"
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 24 Ruby tests with no TS counterpart.

- `integration/test_network.rb → integration/test-network.test.ts (part 2/2)`
  - fails over to another server
  - handles timeout error during pipelined get
  - handles SSL error during read operations
  - handles SSL error during pipelined get
  - handles closed socket with IOError
  - handles asynchronous Thread#raise
  - handles asynchronous Thread#raise during pipelined get
  - handles asynchronous Thread#kill
  - handles asynchronous Thread#kill during pipelined get
  - passes a simple smoke test on a TCP socket
  - passes a simple smoke test on unix socket
  - is raised when Memcached response with a SERVER_ERROR
  - does not return a truncated value when the peer closes mid-response body
  - raises from incr instead of applying it twice
  - retries get and returns the value
  - retries a set without a CAS
  - retries a replace without a CAS
  - raises from add instead of returning false for an add that succeeded
  - raises from instead of retrying it
  - does not replay an incr with an initial value for a base64-encoded key
  - raises from fetch_with_lock instead of losing the recache race it won
  - retries an incr when the connection closes while connecting
  - retries an incr when connecting is refused once
  - retries an incr when draining an earlier quiet block fails

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
