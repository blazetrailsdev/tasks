---
title: "mem-cache-store.trails tests drop the connection on the version handshake, not on the pipelined read"
status: draft
updated: 2026-12-26
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/activesupport/test/cache/stores/mem-cache-store.trails.test.ts` has two tests that inject a dropped connection through `onEachSocket`, which wraps the write of every socket `ConnectionManager#memcachedSocket` opens:

- `:39` "retries a pipelined read after the connection drops"
- `:68` "marks a dead server down and skips it on the next read under failover"

Neither drop reaches the read. `Base#connect` (`packages/dalli/lib/protocol/base.ts:443-449`) sends `version()` as soon as the socket opens, so the first write on a new socket is that handshake. Both tests start with no open connection, so the injected error hits `version()`. They prove that a failed connect is retried or marks the server down, not that a failed pipelined read does. This was already so before trails#11873, whose reviewer noted it.

The path the names describe is the retry of `get_multi` in `vendor/dalli/v5.5.0/lib/dalli/client.rb`, reached from `read_multi_entries` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/cache/mem_cache_store.rb:222`).

Converged shape: let the `version` request through (opcode `0x0b`, byte 1 of the binary request) and drop the connection on the first request after it. Keep the test names.

## Acceptance criteria

- In both tests the injected drop lands on a request of the multi-key read, after `version()` has been answered.
- The failover test still asserts that the second read sends nothing to the dead server.
- If the read path does not recover as dalli does, `packages/dalli` is fixed, not the test.
- Each test is shown to fail when the retry, or the marking down, of a failed read is removed.
