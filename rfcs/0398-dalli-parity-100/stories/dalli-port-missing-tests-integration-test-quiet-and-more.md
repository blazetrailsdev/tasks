---
title: "dalli: port 25 missing tests across 2 files"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 25 Ruby tests with no TS counterpart.

- `integration/test_quiet.rb → integration/test-quiet.test.ts`
  - supports the use of set in a quiet block
  - keeps the other quiet writes when a set raises for
  - supports the use of add in a quiet block
  - supports the use of replace in a quiet block
  - supports the use of delete in a quiet block
  - supports the use of append in a quiet block
  - supports the use of prepend in a quiet block
  - supports the use of incr in a quiet block
  - supports the use of decr in a quiet block
  - supports the use of flush in a quiet block
  - does not corrupt the underlying response buffer when a memcached error occurs in a quiet block
  - raises an error if an invalid operation is used in a multi block
  - only sends the terminating noop to servers that received quiet requests
  - sends no noop when the block makes no requests
  - does not corrupt later reads when quiet deletes miss on several servers
  - gives another thread its own replies while a quiet block has replies pending
  - sends no noop at the end of the block when another thread already read its replies
  - reads the replies of quiet requests made after another thread read the earlier ones
  - returns exactly the requested keys from a get_multi in another thread
  - returns exactly the requested keys from a single-server get_multi in another thread
  - gives another thread its own replies while a quiet incr of a base64 key is pending
  - gives another fiber its own replies while a quiet block has replies pending
  - has protocol instances that respond to quiet?
  - has protocol instances that respond to multi?
- `integration/test_raw_ignores_server_flags.rb → integration/test-raw-ignores-server-flags.test.ts`
  - returns the stored bytes from every raw read

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
