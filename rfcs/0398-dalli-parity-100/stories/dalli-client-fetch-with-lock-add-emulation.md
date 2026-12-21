---
title: "dalli: emulate fetch_with_lock with an add-lock and port thundering-herd tests (1/2)"
status: ready
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity", "dalli-client-get-with-metadata-partial"]
deps-rfc: []
est-loc: 490
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Emulate `fetch_with_lock` (thundering-herd protection) with a lock key taken by `add` and a stale value the client keeps. Tests that assert meta's recache, win or stale wire flags get a `PERMANENT-SKIP`. Port the first half of the file.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `test_instrumentation.rb` (1)
  - includes server.address and server.port (the first of two tests with this name is in `dalli-client-get-with-metadata-partial`)
- `integration/test_numeric_flag_injection.rb` (1)
  - rejects fetch_with_lock TTLs that would inject commands
- `integration/test_thundering_herd.rb` (17)
  - returns value and recache status for existing key
  - returns nil value for non-existent key without vivify
  - vivifies on miss with N flag and returns won_recache
  - returns stale and lost_recache for second client during vivify
  - marks item as stale instead of deleting
  - formats meta_get with N flag
  - formats meta_get with R flag
  - formats meta_get with both N and R flags
  - formats meta_delete with I (stale) flag
  - formats meta_get with h (hit status) flag
  - formats meta_get with l (last access) flag
  - formats meta_get with u (skip LRU bump) flag
  - formats meta_get with all metadata flags combined
  - returns value and metadata for existing key
  - returns nil value for non-existent key
  - supports vivify_ttl option for thundering herd protection
  - keeps the vivify stub alive for a vivify_ttl over 30 days

Skipped today; port the body and unskip (`packages/dalli/test/`):

- `integration/test-namespace-retry.test.ts`: reads the same key on the retry of get_with_metadata and fetch_with_lock

API members missing per `pnpm parity:api --package dalli --missing --arity --inheritance` on a clean build of `f6b0aa36fe`:

- `client.rb`: `fetch_with_lock`
- `client.rb`: `fetch_with_lock_request`

## Acceptance criteria

- [ ] Each listed member is implemented over memjs with the upstream behaviour, and `pnpm parity:api --package dalli --missing` no longer lists it.
- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
