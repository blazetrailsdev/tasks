---
title: "dalli: port test_rack_session.rb"
status: in-progress
updated: 2026-12-25
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 420
priority: null
pr: trails#11838
claim: "2026-12-25T02:14:31Z"
assignee: "dalli-port-rack-session-tests"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `test_rack_session.rb` (28)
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

- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
