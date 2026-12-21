---
title: "dalli: port failover, namespace-retry, auth, admin, fork and fiber integration tests"
status: ready
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps: ["dalli-network-errors-map-to-retryable", "dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs's binary operations, and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

`test_fork_safety.rb` gets a `PERMANENT-SKIP` citing runtime-facts (`fork`).

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `db4d4aa45b` (`vendor/dalli/v5.5.0/test/`):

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
- `integration/test_namespace_retry.rb` (4)
  - reads the same key on the retry of a single-key read
  - writes the same key on the retry of a single-key write
  - reads the same keys on the retry of a single-server get_multi
  - reads the same key on the retry of get_with_metadata and fetch_with_lock
- `integration/test_authentication.rb` (3)
  - warns when username is provided
  - warns when protocol: :binary option is provided
  - warns when credentials are embedded in memcached:// URI
- `integration/test_memcached_admin.rb` (2)
  - support stats
  - support version operation
- `integration/test_fork_safety.rb` (3)
  - automatically reconnects after fork
  - does not resend buffered quiet writes when a forked child closes the client
  - leaves the parent TLS session usable after a forked child closes the client
- `integration/test_fiber_concurrency.rb` (3)
  - does not leave the connection dirty when a non-StandardError aborts a request
  - cleans up when @sock.close itself is interrupted by a second non-StandardError
  - does not tear down a pipelined_get when called from inside a rescue clause

## Acceptance criteria

- [ ] Each listed test is ported, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
