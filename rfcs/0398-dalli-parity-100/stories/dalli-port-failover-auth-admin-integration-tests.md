---
title: "dalli: port failover, authentication, fork and fiber integration tests"
status: in-progress
updated: 2026-12-23
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps: ["dalli-network-errors-map-to-retryable", "dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 280
priority: null
pr: trails#11754
claim: "2026-12-23T13:05:51Z"
assignee: "dalli-client-fetch-with-lock-add-emulation"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

`test_fork_safety.rb` gets a `PERMANENT-SKIP` citing runtime-facts (`fork`).

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_authentication.rb` (3)
  - warns when username is provided
  - warns when protocol: :binary option is provided
  - warns when credentials are embedded in memcached:// URI
- `integration/test_failover.rb` (9)
  - not lead to corrupt sockets
  - silently reconnect if server hiccups
  - reconnects if server idles the connection
  - handle graceful failover
  - handle them gracefully in get_multi
  - handle graceful failover in get_multi
  - stats it still properly report
  - returns one result per server when all are alive
  - flushes the live server and raises when the servers are
- `integration/test_fiber_concurrency.rb` (3)
  - does not leave the connection dirty when a non-StandardError aborts a request
  - cleans up when @sock.close itself is interrupted by a second non-StandardError
  - does not tear down a pipelined_get when called from inside a rescue clause
- `integration/test_fork_safety.rb` (3)
  - automatically reconnects after fork
  - does not resend buffered quiet writes when a forked child closes the client
  - leaves the parent TLS session usable after a forked child closes the client

## Acceptance criteria

- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
