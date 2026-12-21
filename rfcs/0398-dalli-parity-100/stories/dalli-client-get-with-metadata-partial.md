---
title: "dalli: port get_with_metadata partially (value and cas; meta-only fields nil)"
status: ready
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 420
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs's binary operations, and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Port `get_with_metadata` / `get_multi_with_metadata` so they return a `CacheResult` holding the value and cas. `hit_before`, `last_access` and `ttl_remaining` are nil, because only the meta protocol reports them. Tests that assert those fields get a `PERMANENT-SKIP`.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `db4d4aa45b` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_cache_result.rb` (8)
  - returns a CacheResult for a hit
  - returns a CacheResult for a miss
  - passes through return_hit_status/return_last_access/return_ttl_remaining
  - reports a tombstoned item as stale rather than missing
  - returns a Hash of CacheResult for the keys found
  - reports a tombstoned item as stale rather than missing
  - returns an empty hash for no keys
  - forwards req_options to #get_multi_with_metadata
- `integration/test_get_multi_with_metadata.rb` (12)
  - returns value, cas and stale for each key found
  - omits keys that were not found
  - returns an empty hash when nothing is found
  - returns an empty hash for no keys
  - reports a tombstoned item as stale rather than missing
  - yields key and metadata when given a block, returning nil
  - strips the namespace from returned keys
  - returns values unmarshalled in raw mode
  - handles keys requiring base64 encoding
  - raises with server(s)
  - raises with a block with server(s)
  - round-trips non-string values
- `integration/test_metadata_network_errors.rb` (7)
  - retries a single-server metadata read without applying the namespace twice
  - raises a terminal network error from a single-server metadata read
  - raises when a single-server metadata retry becomes a terminal failure
  - retries a multi-server metadata read and returns all servers results
  - raises instead of returning partial metadata when a later server fails
  - does not yield partial metadata to the block when a later server fails
  - propagates terminal failures through the CacheResult adapter

API members missing per `pnpm parity:api --package dalli --missing --arity --inheritance` on a clean build of `db4d4aa45b`:

- `client.rb`: `get_with_metadata`
- `client.rb`: `get_with_metadata_result`
- `client.rb`: `get_multi_with_metadata`
- `client.rb`: `get_multi_with_metadata_result`
- `client.rb`: `single_server_get_multi_with_metadata`

## Acceptance criteria

- [ ] Each listed member is implemented over memjs with the upstream behaviour, and `pnpm parity:api --package dalli --missing` no longer lists it.
- [ ] Each listed test is ported, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
