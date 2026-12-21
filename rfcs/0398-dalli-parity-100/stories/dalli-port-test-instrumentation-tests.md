---
title: "dalli: port 29 missing tests from test_instrumentation.rb"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 406
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 29 Ruby tests with no TS counterpart.

- `test_instrumentation.rb → test-instrumentation.test.ts`
  - returns nil when OpenTelemetry is not defined
  - returns false when OpenTelemetry is not available
  - causes .enabled? to return false
  - yields the block and returns its result when tracing is disabled
  - propagates exceptions from the block
  - includes db.system.name set to memcached
  - is frozen
  - returns true for enabled? when OpenTelemetry is available
  - creates a span with correct name and attributes
  - returns the block result
  - re-raises exceptions
  - merges default attributes with provided attributes
  - yields the span to the block
  - allows setting attributes on the span after execution
  - yields nil when tracing is disabled
  - splits server.address and server.port for TCP servers
  - uses socket path for server.address on Unix sockets and omits server.port
  - includes full key text when otel_db_statement is :include
  - obfuscates key when otel_db_statement is :obfuscate
  - omits db.query.text by default
  - includes multiple keys for set_multi with :include
  - includes keys for get_multi with :include
  - includes keys for delete_multi with :include
  - includes peer.service when otel_peer_service is configured
  - omits peer.service by default
  - includes server.address and server.port
  - includes server.address and server.port
  - uses db.operation.name instead of db.operation
  - uses db.system.name instead of db.system

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
