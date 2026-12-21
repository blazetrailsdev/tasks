---
title: "dalli: port 24 missing tests from protocol/test_response_processor.rb (part 3/3)"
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
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 24 Ruby tests with no TS counterpart.

- `protocol/test_response_processor.rb → protocol/test-response-processor.test.ts (part 3/3)`
  - raises DalliError for unexpected response
  - raises ServerError for SERVER_ERROR response
  - skips a hit with no key, on both parse paths
  - raises DalliError for a base64 key that is not valid base64, on both parse paths
  - reads a hit with no s flag using the size after VA
  - reads flags in any order, a base64 key, and a missing CAS
  - returns an empty value for a VA 0 hit, consuming its terminator
  - returns [0] for a VA 0 hit whose terminator has not arrived
  - parses VA headers in place with the same results as the token path
  - reads the key from a VA line
  - rejects a pipelined reply whose value is not followed by CRLF
  - accepts a value that itself ends with CR or LF
  - rejects a pipelined reply that claims an impossible value size
  - skips a bodyless error reply instead of treating it as the end of the pipeline
  - skips SERVER_ERROR and EN replies the same way
  - returns [0] when the body has not fully arrived
  - returns [0, nil, nil, nil, nil] when buffer has no header
  - returns header info for complete response without body
  - marks an EN response as a miss
  - does not mark a found item as a miss
  - does not mark a stale item as a miss
  - omits ttl_remaining unless requested
  - returns ttl_remaining when requested
  - returns -1 for ttl_remaining when the item has no expiry

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
