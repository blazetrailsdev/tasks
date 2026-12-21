---
title: "dalli: port 6 missing tests from integration/test_serializer.rb"
status: done
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 84
priority: null
pr: trails#11645
claim: "2026-12-20T23:50:54Z"
assignee: "dalli-port-integration-test-network-tests-2"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 6 Ruby tests with no TS counterpart.

- `integration/test_serializer.rb → integration/test-serializer.test.ts`
  - defaults to Marshal
  - skips the serializer for simple strings when string_fastpath is enabled
  - respects per-request string_fastpath overriding the client-level option
  - round-trips fastpath strings when compression is enabled (per-request option)
  - supports a custom serializer
  - supports no serialization

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
