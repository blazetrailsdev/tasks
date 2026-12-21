---
title: "dalli: add append/prepend/gat over memjs and port the basic-operations integration tests"
status: ready
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Send `append`, `prepend` and `gat` as binary-protocol frames through `protocol/base.ts`, as the existing `touch` and `set` do. `GAT` (0x1d) is one atomic operation, so `gat` needs no separate `touch` and `get`. Tests that need a method another story adds (`set_multi`, `delete_multi`, `quiet`) may stay `BLOCKED:` on that story.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_operations.rb` (13)
  - returns the value and touches on a hit
  - returns nil on a miss
  - raises for a bad amount inside a quiet block without discarding earlier quiet writes
  - support the append and prepend operations
  - sets multiple key-value pairs
  - accepts a TTL parameter
  - handles empty hash gracefully
  - works with complex values
  - works with raw option
  - deletes multiple keys
  - handles empty array gracefully
  - handles non-existent keys gracefully
  - deletes only specified keys
- `integration/test_raw_request.rb` (6)
  - returns raw bytes from get, get_cas, get_with_metadata and fetch
  - returns raw bytes from the multi-get methods on a single server
  - returns raw bytes from the multi-get methods across servers
  - round-trips through set and get
  - round-trips through set and get_multi
  - round-trips through set_multi and get_multi
- `integration/test_raw_ignores_server_flags.rb` (1)
  - returns the stored bytes from every raw read
- `integration/test_numeric_flag_injection.rb` (4)
  - rejects an incr/decr default that would inject commands
  - rejects fetch_with_lock TTLs that would inject commands
  - still accepts Integer and decimal String defaults
  - keeps the connection usable after rejecting a value
- `integration/test_auto_created_keys.rb` (3)
  - creates counters that memcached names by their base64 key
  - ignores replies for keys that were not requested, with verify_reply_keys
  - checks reply keys only when asked to

API members missing per `pnpm parity:api --package dalli --missing --arity --inheritance` on a clean build of `f6b0aa36fe`:

- `client.rb`: `append`
- `client.rb`: `prepend`
- `client.rb`: `gat`
- `client.rb`: `validate_integer!`
- `protocol/base.rb`: `cache_nils?`

## Acceptance criteria

- [ ] Each listed member is implemented over memjs with the upstream behaviour, and `pnpm parity:api --package dalli --missing` no longer lists it.
- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
