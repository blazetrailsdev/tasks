---
title: "dalli: port 25 missing tests from integration/test_network.rb (part 1/2)"
status: blocked
updated: 2026-12-20
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: "2026-12-20T19:20:51Z"
assignee: "dalli-api-protocol-response-processor-2"
blocked-by: "Blocked on port-dalli-protocol-layer-and-drop-memjs (operator decision 2026-12-10 keeps Protocol::Meta and the socket layer out of the port; trails' dalli runs over memjs). No packages/dalli/lib/protocol/response-processor.ts exists and part 1 (dalli-api-protocol-response-processor) is blocked the same way; test_network.rb drives the raw socket/SSL ConnectionManager. Unblock when the operator approves porting that layer."
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 25 Ruby tests with no TS counterpart.

- `integration/test_network.rb → integration/test-network.test.ts (part 1/2)`
  - handle no server available
  - gives up on a server that accepts connections but never answers
  - gives up on multi-writes to a server that drops the connection before replying
  - gives up on multi-gets from a server that never answers
  - gives up in get_with_metadata and fetch_with_lock with down_retry_delay: 0
  - times out on a server that stops partway through a value
  - keeps a server that answers get_multi slowly
  - raises when a reply value is not followed by CRLF
  - handle connection reset
  - handle connection reset with unix socket
  - handle malformed response
  - handle socket timeouts
  - handle connect timeouts
  - handle read timeouts
  - closes the connection when a reply line has no CRLF within the line limit
  - handles operation timeouts
  - does not retry NetworkError from down! with socket_max_failures: 0
  - opens a standard TCP connection when ssl_context is not configured
  - opens a SSL TCP connection when there is an SSL context set
  - reads large pipelined replies over SSL
  - allow TCP connections to be configured for keepalive
  - fails when SSL client connects to non-SSL server
  - fails when SSL verification fails due to untrusted certificate
  - raises a Dalli::NetworkError rather than an OpenSSL error
  - marks the server down after socket_max_failures

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
