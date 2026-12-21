---
title: "dalli: port server up/down state on Protocol::Base and network tests (1/2)"
status: ready
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 480
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

`protocol/connection-manager.ts` already raises `RetryableNetworkError`, and `Client#perform` already retries on it. Missing are the `Protocol::Base` members listed below, which delegate to the connection manager. Port them, then the first half of the network tests, and fix any retry or failover gap those tests expose.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_network.rb` (25)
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

API members missing per `pnpm parity:api --package dalli --missing --arity --inheritance` on a clean build of `f6b0aa36fe`:

- `protocol/base.rb`: `up!`
- `protocol/base.rb`: `down!`
- `protocol/base.rb`: `reconnect_down_server?`
- `protocol/base.rb`: `raise_down_error`

## Acceptance criteria

- [ ] Each listed member is implemented over memjs with the upstream behaviour, and `pnpm parity:api --package dalli --missing` no longer lists it.
- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
