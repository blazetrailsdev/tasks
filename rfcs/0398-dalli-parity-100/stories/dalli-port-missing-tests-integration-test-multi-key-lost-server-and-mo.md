---
title: "dalli: port 27 missing tests across 3 files"
status: in-progress
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 378
priority: null
pr: trails#11673
claim: "2026-12-21T16:20:54Z"
assignee: "dalli-port-missing-tests-integration-test-large-multi-get-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 27 Ruby tests with no TS counterpart.

- `integration/test_multi_key_lost_server.rb → integration/test-multi-key-lost-server.test.ts`
  - raises when its only server stops while connected
  - raises when one of its servers stops while connected
  - with failover when its only server stops
  - moves the stopped server's keys elsewhere with failover
  - a server that was down before it started
  - set_multi writes the keys that have a server before raising RingError
  - delete_multi deletes the keys that have a server before raising RingError
  - reads the surviving server and misses the moved keys with failover
  - writes the moved keys to the surviving server with failover
  - does not yield a partial batch from get_multi_with_metadata
  - still retries a transient error when another server was down from the start
  - reads from a restarted server once it is back
- `integration/test_namespace_and_key.rb → integration/test-namespace-and-key.test.ts`
  - handles namespaced keys
  - handles a nil namespace
  - truncates cache keys that are too long
  - handles namespaced keys in get_multi
  - handles special Regexp characters in namespace with get_multi
  - allows whitespace characters in keys
  - does not allow blanks for keys
  - allow the namespace to be a symbol
  - returns binary keys that aren't valid UTF-8 under the caller's keys
  - returns keys too long to send as is under the caller's keys
  - returns one entry for a key given more than once
- `integration/test_namespace_retry.rb → integration/test-namespace-retry.test.ts`
  - reads the same key on the retry of a single-key read
  - writes the same key on the retry of a single-key write
  - reads the same keys on the retry of a single-server get_multi
  - reads the same key on the retry of get_with_metadata and fetch_with_lock

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
