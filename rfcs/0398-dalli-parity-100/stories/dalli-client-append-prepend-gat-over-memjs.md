---
title: "dalli: add append/prepend/gat over memjs and port the basic-operations integration tests"
status: in-progress
updated: 2026-12-22
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 260
priority: null
pr: trails#11701
claim: "2026-12-22T06:10:51Z"
assignee: "dalli-client-append-prepend-gat-over-memjs"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Send `append`, `prepend` and `gat` as binary-protocol frames through `protocol/base.ts`, as the existing `touch` and `set` do. `GAT` (0x1d) is one atomic operation, so `gat` needs no separate `touch` and `get`.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_operations.rb` (3)
  - returns the value and touches on a hit
  - returns nil on a miss
  - support the append and prepend operations
- `integration/test_raw_request.rb` (2)
  - round-trips through set and get
  - round-trips through set and get_multi
- `integration/test_auto_created_keys.rb` (1)
  - checks reply keys only when asked to
- `integration/test_encoding.rb` (1)
  - appends and prepends UTF-16 values as their bytes
- `integration/test_numeric_flag_injection.rb` (3)
  - rejects an incr/decr default that would inject commands
  - still accepts Integer and decimal String defaults
  - keeps the connection usable after rejecting a value

API members missing per `pnpm parity:api --package dalli --missing --arity --inheritance` on a clean build of `f6b0aa36fe`:

- `client.rb`: `append`
- `client.rb`: `prepend`
- `client.rb`: `gat`
- `client.rb`: `validate_integer!`
- `protocol/base.rb`: `cache_nils?`

## Acceptance criteria

- [ ] Each listed member is implemented over memjs with the upstream behaviour, apart from any difference the Context states, and `pnpm parity:api --package dalli --missing` no longer lists it.
- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
