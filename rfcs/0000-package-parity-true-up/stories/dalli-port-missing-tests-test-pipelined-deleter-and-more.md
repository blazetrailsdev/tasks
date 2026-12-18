---
title: "dalli: port 16 missing tests across 3 files"
status: draft
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 224
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 16 Ruby tests with no TS counterpart.

- `test_pipelined_deleter.rb → test-pipelined-deleter.test.ts`
  - propagates a RetryableNetworkError instead of swallowing it
  - propagates a plain NetworkError instead of swallowing it
  - still swallows a non-network DalliError, moving on to the next server
  - propagates a RetryableNetworkError instead of swallowing it
- `test_pipelined_getter.rb → test-pipelined-getter.test.ts`
  - waits when no decrypted TLS bytes are pending
  - doesn't wait for a server holding replies that arrived during the send
  - propagates a RetryableNetworkError instead of swallowing it
  - propagates a plain NetworkError instead of swallowing it
  - swallows a non-network DalliError
  - sends each server's terminating noop before the next server's queries
  - drops a server whose noop fails with a non-network DalliError
  - aborts the servers already started, then re-raises, on a NetworkError
- `test_pipelined_setter.rb → test-pipelined-setter.test.ts`
  - propagates a RetryableNetworkError instead of swallowing it
  - propagates a plain NetworkError instead of swallowing it
  - still swallows a non-network DalliError, moving on to the next server
  - propagates a RetryableNetworkError instead of swallowing it

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
