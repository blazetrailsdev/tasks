---
title: "dalli: port large-multi-get and multi-key-lost-server integration tests"
status: ready
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps:
  - dalli-client-set-multi-delete-multi-get-multi-cas
  - dalli-exclude-wire-layer-from-parity
  - dalli-client-get-with-metadata-partial
  - dalli-client-quiet-multi-over-memjs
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

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `db4d4aa45b` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_large_multi_get.rb` (15)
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
- `integration/test_multi_key_lost_server.rb` (12)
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

## Acceptance criteria

- [ ] Each listed test is ported, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
