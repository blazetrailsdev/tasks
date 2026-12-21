---
title: "dalli: port 28 missing tests from test_rack_session.rb"
status: closed
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 392
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by the RFC 0398 rewrite (2026-12-21): dalli stays a memjs wrapper, the wire layer is excluded from parity, and the gap is re-cut into feature stories measured on trails db4d4aa45b."
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 28 Ruby tests with no TS counterpart.

- `test_rack_session.rb → test-rack-session.test.ts`
  - faults on no connection
  - connects to existing server
  - passes options to MemCache
  - rejects a :cache option
  - generates sids without an existing Dalli::Client
  - upgrades to a connection pool
  - loads and works without the connection_pool gem when pooling is not used
  - does not pass pool options to Dalli::Client or modify the options hash
  - logs a warning when deleting a session fails, without raising
  - starts a new session when the stored one cannot be decoded
  - creates a new cookie
  - determines session from a cookie
  - determines session only from a cookie by default
  - determines session from params
  - survives nonexistant cookies
  - survives nonexistant blank cookies
  - sets an expiration on new sessions
  - maintains freshness of existing sessions
  - expires a session that has been refreshed
  - does not send the same session id if it did not change
  - deletes cookies with :drop option
  - provides new session id with :renew option
  - omits cookie with :defer option but still updates the state
  - omits cookie and state update with :skip option
  - updates deep hashes correctly
  - doesn't allow session id to be reused
  - returns a valid 401 that expires the cookie on the configured path and domain
  - expires the cookie when the session options are not a Hash

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
