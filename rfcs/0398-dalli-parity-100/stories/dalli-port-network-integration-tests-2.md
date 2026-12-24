---
title: "dalli: port network integration tests (2/2)"
status: in-progress
updated: 2026-12-24
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps:
  [
    "dalli-exclude-wire-layer-from-parity",
    "dalli-network-errors-map-to-retryable",
    "dalli-client-quiet-multi-over-memjs",
    "dalli-client-fetch-with-lock-add-emulation",
  ]
deps-rfc: []
est-loc: 420
priority: null
pr: trails#11803
claim: "2026-12-24T15:44:29Z"
assignee: "dalli-port-large-multi-get-and-lost-server-integration-tests"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

The second half of the file, plus every network test that calls a method added by another story.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_network.rb` (28)
  - gives up on multi-writes to a server that drops the connection before replying
  - gives up on multi-gets from a server that never answers
  - gives up in get_with_metadata and fetch_with_lock with down_retry_delay: 0
  - raises when a reply value is not followed by CRLF
  - fails over to another server
  - handles timeout error during pipelined get
  - handles SSL error during read operations
  - handles SSL error during pipelined get
  - handles closed socket with IOError
  - handles asynchronous Thread#raise
  - handles asynchronous Thread#raise during pipelined get
  - handles asynchronous Thread#kill
  - handles asynchronous Thread#kill during pipelined get
  - passes a simple smoke test on a TCP socket
  - passes a simple smoke test on unix socket
  - is raised when Memcached response with a SERVER_ERROR
  - does not return a truncated value when the peer closes mid-response body
  - raises from incr instead of applying it twice
  - retries get and returns the value
  - retries a set without a CAS
  - retries a replace without a CAS
  - raises from add instead of returning false for an add that succeeded
  - raises from instead of retrying it
  - does not replay an incr with an initial value for a base64-encoded key
  - raises from fetch_with_lock instead of losing the recache race it won
  - retries an incr when the connection closes while connecting
  - retries an incr when connecting is refused once
  - retries an incr when draining an earlier quiet block fails

## Acceptance criteria

- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
