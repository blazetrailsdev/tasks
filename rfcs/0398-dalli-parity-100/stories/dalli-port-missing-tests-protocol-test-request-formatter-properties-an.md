---
title: "dalli: port 14 missing tests across 2 files"
status: blocked
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps:
  - port-dalli-protocol-layer-and-drop-memjs
deps-rfc: []
est-loc: 196
priority: null
pr: null
claim: "2026-12-21T13:21:00Z"
assignee: "dalli-port-missing-tests-integration-test-cas-and-more"
blocked-by: "port-dalli-protocol-layer-and-drop-memjs (operator-blocked): Protocol::Meta::RequestFormatter and ResponseBuffer/ResponseProcessor are unported (lib/protocol/response-buffer.ts holds only COMPACT_THRESHOLD); also dalli-api-protocol-response-buffer."
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 14 Ruby tests with no TS counterpart.

- `protocol/test_request_formatter_properties.rb → protocol/test-request-formatter-properties.test.ts`
  - frames every single-key request as exactly one well-formed command
  - frames every multi-key request as one command per key plus the terminating noop
  - never drops a caller-supplied CAS
  - emits TTLs, deltas and initial values only within the ranges memcached accepts
- `protocol/test_response_buffer.rb → protocol/test-response-buffer.test.ts`
  - returns false for an uninitialized buffer
  - returns true for a ready buffer
  - returns false for a cleared buffer
  - returns all nils when the buffer is empty
  - returns all nils if the response value hasn't yet been buffered
  - returns the parsed value if it has been fully buffered
  - returns the parsed value if it has been fully buffered on a subsequent read
  - compacts the buffer when it has largely been read
  - advances the offset
  - returns [true, *nil] when reaching MN

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
