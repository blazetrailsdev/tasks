---
title: "dalli: port 28 missing tests across 3 files"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 392
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 28 Ruby tests with no TS counterpart.

- `integration/test_ttl.rb → integration/test-ttl.test.ts`
  - raises error with invalid client level expires_in
  - supports a TTL on set
  - generates an ArgumentError for ttl that does not support to_i
  - raises error with a client level expires_in that is not a whole number
  - raises ArgumentError from every operation that takes a TTL and stores nothing
  - raises inside a quiet block instead of silently doing nothing
  - raises from fetch_with_lock before calling the block
  - raises from fetch, cas and cas! before calling the block
  - accepts the largest relative and absolute TTLs, and a TTL given as a String of decimal digits
  - stores a TTL over 30 days as the Unix time it becomes
  - accepts a negative TTL, which expires the item
- `integration/test_with_deadline.rb → integration/test-with-deadline.test.ts`
  - raises DeadlineExceededError without retrying or counting a failure
  - bounds get_multi across servers
  - bounds set_multi across servers
  - bounds a large request the server stops reading
  - bounds a connect that gets no answer to its version check
  - runs calls that finish in time as usual
  - raises before sending once the deadline has passed, keeping the connection
  - restores the socket's timeout after a request it cut short
- `protocol/test_base.rb → protocol/test-base.test.ts`
  - returns false when client is not in raw mode
  - returns true when client is in raw mode
  - returns true when the connection succeeds on the first attempt
  - retries once on a transient (retryable) network error and returns true if it then succeeds
  - returns false once a retryable failure is followed by a terminal network error
  - returns false immediately on a terminal network error, without retrying
  - starts pipelined_get_interleaved with an empty buffer
  - parses held replies between chunks when the socket has nothing more
  - is cleared when the connection closes

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
