---
title: "dalli: add set_multi, delete_multi and get_multi_cas over memjs"
status: done
updated: 2026-12-22
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity", "dalli-client-append-prepend-gat-over-memjs"]
deps-rfc: []
est-loc: 380
priority: null
pr: trails#11714
claim: "2026-12-22T16:24:30Z"
assignee: "dalli-client-set-multi-delete-multi-get-multi-cas"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Group keys per server through the `Ring`, then pipeline each group as quiet binary frames ended by a `NOOP`, as `protocol/base.ts` already does for `get_multi` with `GETKQ`.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_pipelined_set.rb` (12)
  - sets multiple key-value pairs
  - sets with custom TTL
  - sets with raw mode
  - handles empty hash
  - handles large batch
  - works with get_multi round-trip
  - retries on a transient (retryable) network error and completes the write
  - raises Dalli::NetworkError on a terminal (non-retryable) network error
  - stores each value under its key
  - stores every good key and raises for on a single server
  - logs keys but not values for on a single server
  - stores every good key and raises for across servers

Skipped today; port the body and unskip (`packages/dalli/test/`):

- `integration/test-cas.test.ts`: supports multi-get with CAS

API members missing per `pnpm parity:api --package dalli --missing --arity --inheritance` on a clean build of `f6b0aa36fe`:

- `client.rb`: `set_multi`
- `client.rb`: `delete_multi`
- `client.rb`: `get_multi_cas`
- `client.rb`: `single_server_set_multi`
- `client.rb`: `single_server_delete_multi`

## Acceptance criteria

- [ ] Each listed member is implemented over memjs with the upstream behaviour, apart from any difference the Context states, and `pnpm parity:api --package dalli --missing` no longer lists it.
- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
