---
title: "dalli: port 16 missing tests from integration/test_pipelined_get.rb (part 2/2)"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 224
priority: null
pr: null
claim: "2026-12-20T23:50:54Z"
assignee: "dalli-port-integration-test-network-tests-2"
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 16 Ruby tests with no TS counterpart.

- `integration/test_pipelined_get.rb → integration/test-pipelined-get.test.ts (part 2/2)`
  - returns an empty value without cutting off the rest of its server
  - returns every value, in both hash and block form, across servers
  - strips the namespace from returned keys
  - still returns real CAS values from get_multi_cas
  - stays in step when the block raises
  - stays in step when the block raises from get_multi_cas
  - stays in step when the block breaks
  - stays in step when a Timeout.timeout fires during the get_multi
  - stays in step when a value cannot be deserialized
  - raises and stays in step when the block makes a request to the same server
  - keeps the connection open when the get_multi completes
  - raises from get_multi
  - raises from get_multi with a block, after yielding the other values
  - raises from get_multi_cas
  - raises when the value is read while the requests are being sent
  - works with chunked requests

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
