---
title: "dalli: port 1 missing tests from protocol/test_response_processor_fuzz.rb"
status: blocked
updated: 2026-12-20
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: "2026-12-20T11:50:51Z"
assignee: "dalli-api-pipelined-deleter"
blocked-by: "Waits on port-dalli-protocol-layer-and-drop-memjs (operator decision): needs Dalli::Protocol::Meta (pipelined_delete/pipelined_set/finish_*), KeyGrouping, Ring#lock, Meta::ResponseProcessor and the raw-socket ConnectionManager, none of which exist over memjs on origin/main (packages/dalli/lib/protocol/connection-manager.ts wraps memjs.Server)."
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 1 Ruby tests with no TS counterpart.

- `protocol/test_response_processor_fuzz.rb → protocol/test-response-processor-fuzz.test.ts`
  - agrees between the pipelined and single-key parsers on random reply streams

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
