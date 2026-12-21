---
title: "dalli: port 29 missing tests across 4 files"
status: in-progress
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 406
priority: null
pr: trails#11673
claim: "2026-12-21T16:20:54Z"
assignee: "dalli-port-missing-tests-integration-test-large-multi-get-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 29 Ruby tests with no TS counterpart.

- `integration/test_large_multi_get.rb → integration/test-large-multi-get.test.ts`
  - returns every value from get_multi
  - returns every value from get_multi_with_metadata
  - returns every value from get_multi_cas
  - returns every value from get_multi_cas when the request fits the send buffer
  - returns every value from get_multi_cas when the keys are sent in chunks
  - deletes every key with delete_multi, missing or not
  - works over TCP with a small send buffer
  - sends large values and small ones together over TCP with a small send buffer
  - doesn't keep a large value's String after set returns
  - works over TLS with a small send buffer
  - fails after socket_timeout without sending, as a blocking write does (pause )
  - fails on bytes that are no reply
  - fails on more replies than it was sent requests
  - fails on more replies than requests while a large value is sent
  - fails on a value larger than max_response_bytes
- `integration/test_marshal.rb → integration/test-marshal.test.ts`
  - does not allow values over the 1MB limit
  - raises ValueOverMaxSize for a value that fits only without the key and item header
  - stores the largest value that the item size limit allows
  - allow large values under the limit to be set
  - errors appropriately when the value cannot be marshalled
- `integration/test_memcached_admin.rb → integration/test-memcached-admin.test.ts`
  - support stats
  - support version operation
- `integration/test_metadata_network_errors.rb → integration/test-metadata-network-errors.test.ts`
  - retries a single-server metadata read without applying the namespace twice
  - raises a terminal network error from a single-server metadata read
  - raises when a single-server metadata retry becomes a terminal failure
  - retries a multi-server metadata read and returns all servers results
  - raises instead of returning partial metadata when a later server fails
  - does not yield partial metadata to the block when a later server fails
  - propagates terminal failures through the CacheResult adapter

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
