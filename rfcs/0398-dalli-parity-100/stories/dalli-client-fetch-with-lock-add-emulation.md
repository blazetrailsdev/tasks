---
title: "dalli: emulate fetch_with_lock with an add-based lock key"
status: in-progress
updated: 2026-12-23
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages: ["dalli"]
deps:
  - dalli-exclude-wire-layer-from-parity
  - dalli-client-get-with-metadata-partial
deps-rfc: []
est-loc: 360
priority: null
pr: trails#11754
claim: "2026-12-23T13:05:51Z"
assignee: "dalli-client-fetch-with-lock-add-emulation"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Upstream, `fetch_with_lock` sends one meta get whose `N` flag creates a stub on a miss, and the reply says whether this client won the right to regenerate (`client.rb`, `fetch_with_lock_request`). The binary protocol has no such flag, so emulate it with a second key, the lock key, derived from the validated key and stored on the same server:

1. Read the key. On a hit, return the value without calling the block.
2. On a miss, `add` the lock key with `lock_ttl`. `add` is atomic, so exactly one client wins.
3. The winner reads the key again, because another client may have finished between steps 1 and 2. If it is still missing, run the block, `set` the result with `ttl`, delete the lock key and return the result.
4. A loser returns the value it read, which is nil on a miss. It neither waits nor calls the block, as upstream.

If the block raises, leave the lock key to expire after `lock_ttl`, as upstream leaves its stub. `vivify_ttl` on `get_with_metadata` uses the same lock key and reports `won_recache`.

Two differences from upstream follow from the protocol. Record both in the out-of-scope section:

- `recache_threshold` is validated but has no effect, because the binary protocol does not report an item's remaining TTL. Values are regenerated on expiry, not before it.
- No client is served a stale value, because an expired or deleted item is gone.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `test_instrumentation.rb` (1)
  - includes server.address and server.port (the first of two tests with this name is in `dalli-client-get-with-metadata-partial`)
- `integration/test_numeric_flag_injection.rb` (1)
  - rejects fetch_with_lock TTLs that would inject commands
- `integration/test_thundering_herd.rb` (7)
  - supports vivify_ttl option for thundering herd protection
  - keeps the vivify stub alive for a vivify_ttl over 30 days
  - regenerates value on cache miss
  - returns cached value without calling block
  - requires a block
  - works with complex values
  - only allows one client to regenerate

Skipped today; port the body and unskip (`packages/dalli/test/`):

- `integration/test-namespace-retry.test.ts`: reads the same key on the retry of get_with_metadata and fetch_with_lock

API members missing per `pnpm parity:api --package dalli --missing --arity --inheritance` on a clean build of `f6b0aa36fe`:

- `client.rb`: `fetch_with_lock`
- `client.rb`: `fetch_with_lock_request`

## Acceptance criteria

- [ ] Each listed member is implemented over memjs with the upstream behaviour, apart from any difference the Context states, and `pnpm parity:api --package dalli --missing` no longer lists it.
- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
- [ ] A test runs two clients concurrently on a missing key: the block runs once, and the loser returns without waiting.
- [ ] A test covers a block that raises: the lock key remains until `lock_ttl`.
