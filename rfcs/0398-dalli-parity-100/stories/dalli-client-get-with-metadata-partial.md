---
title: "dalli: port get_with_metadata partially (value and cas; meta-only fields nil)"
status: in-progress
updated: 2026-12-23
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages: ["dalli"]
deps:
  [
    "dalli-exclude-wire-layer-from-parity",
    "dalli-client-append-prepend-gat-over-memjs",
    "dalli-client-set-multi-delete-multi-get-multi-cas",
  ]
deps-rfc: []
est-loc: 470
priority: null
pr: trails#11742
claim: "2026-12-23T03:04:44Z"
assignee: "dalli-client-get-with-metadata-partial"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

`get_with_metadata` returns a Hash with `value`, `cas` and `miss`, and `get_multi_with_metadata` returns one Hash per key found. The `_result` forms wrap each Hash in a `CacheResult`. `hit_before`, `last_access` and `ttl_remaining` come only from the meta protocol: when requested, the key is present with a nil value; when not requested, it is absent, as upstream. `skip_lru_bump` and `recache_ttl` are validated where upstream validates them and otherwise have no effect. `vivify_ttl` is validated here and implemented in `dalli-client-fetch-with-lock-add-emulation`. Tests that need a real value for a meta-only field become `PERMANENT-SKIP`.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `test_instrumentation.rb` (1)
  - includes server.address and server.port (the second of two tests with this name is in `dalli-client-fetch-with-lock-add-emulation`)
- `integration/test_raw_request.rb` (3)
  - returns raw bytes from get, get_cas, get_with_metadata and fetch
  - returns raw bytes from the multi-get methods on a single server
  - returns raw bytes from the multi-get methods across servers
- `integration/test_cache_result.rb` (5)
  - returns a CacheResult for a hit
  - returns a CacheResult for a miss
  - passes through return_hit_status/return_last_access/return_ttl_remaining
  - returns a Hash of CacheResult for the keys found
  - returns an empty hash for no keys
- `integration/test_get_multi_with_metadata.rb` (11)
  - returns value, cas and stale for each key found
  - omits keys that were not found
  - returns an empty hash when nothing is found
  - returns an empty hash for no keys
  - yields key and metadata when given a block, returning nil
  - strips the namespace from returned keys
  - returns values unmarshalled in raw mode
  - handles keys requiring base64 encoding
  - raises with server(s)
  - raises with a block with server(s)
  - round-trips non-string values
- `integration/test_raw_ignores_server_flags.rb` (1)
  - returns the stored bytes from every raw read

Skipped today; port the body and unskip (`packages/dalli/test/`):

- `integration/test-metadata-network-errors.test.ts`: all 7 tests
- `integration/test-namespace-and-key.test.ts`: the 3 parameterised multi-get tests (their `get_multi_cas` arms need `dalli-client-set-multi-delete-multi-get-multi-cas`)

API members missing per `pnpm parity:api --package dalli --missing --arity --inheritance` on a clean build of `f6b0aa36fe`:

- `client.rb`: `get_with_metadata`
- `client.rb`: `get_with_metadata_result`
- `client.rb`: `get_multi_with_metadata`
- `client.rb`: `get_multi_with_metadata_result`
- `client.rb`: `single_server_get_multi_with_metadata`

## Acceptance criteria

- [ ] Each listed member is implemented over memjs with the upstream behaviour, apart from any difference the Context states, and `pnpm parity:api --package dalli --missing` no longer lists it.
- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
