---
title: "dalli: route keys by routing token in the Ring and port the routing-token tests"
status: ready
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 480
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs's binary operations, and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Routing tokens choose a server on the client side, so they work over memjs. Port that routing through `Ring` / `KeyManager`. This replaces the 0371 story `dalli-routing-token-and-tombstone-upstream-tests-remainder`, which is being closed.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `db4d4aa45b` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_routing_tokens.rb` (12)
  - returns nil on a miss with routing tokens
  - gat returns a scalar with routing tokens
  - get_cas returns the usual [value, cas] tuple with routing tokens
  - get_with_metadata accepts routing tokens alongside its own options
  - accepts routing tokens without changing return shape
  - set_cas and replace_cas accept routing tokens
  - accepts routing tokens without changing return shape (raw mode)
  - accepts routing tokens and adjusts the counter, return shape unchanged
  - cas accepts routing tokens
  - fetch_with_lock threads routing tokens into every request it issues
  - puts P and L tokens on the wire for get, set, and incr
  - lets lock_ttl win over a colliding :vivify_ttl in req_options
- `integration/test_routing_tokens_bulk.rb` (19)
  - accepts routing tokens on the pipelined path without changing the result
  - accepts routing tokens on the single-server fast path
  - accepts routing tokens in block form
  - threads req_options into the :pipelined_get dispatch
  - accepts routing tokens without changing the result shape
  - threads req_options into PipelinedGetter#process
  - accepts routing tokens on the pipelined path
  - accepts routing tokens on the single-server fast path
  - threads req_options into PipelinedGetter#process_with_metadata
  - accepts routing tokens on the pipelined path
  - accepts routing tokens on the single-server fast path
  - accepts routing tokens without changing the return value
  - delete_cas accepts routing tokens alongside a CAS check
  - accepts routing tokens on the pipelined path
  - accepts routing tokens on the single-server fast path
  - combines routing tokens with tombstone options
  - rejects bad tokens before touching the connection, on every affected method
  - quiet_get_request includes routing tokens
  - puts P and L tokens on every line of a multi-get, multi-set, and multi-delete

API members missing per `pnpm parity:api --package dalli --missing --arity --inheritance` on a clean build of `db4d4aa45b`:

- `protocol/base.rb`: `routing_token_kwargs`
- `protocol/base.rb`: `routing_tokens?`
- `ring.rb`: `value`
- `ring.rb`: `server`

## Acceptance criteria

- [ ] Each listed member is implemented over memjs with the upstream behaviour, and `pnpm parity:api --package dalli --missing` no longer lists it.
- [ ] Each listed test is ported, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
