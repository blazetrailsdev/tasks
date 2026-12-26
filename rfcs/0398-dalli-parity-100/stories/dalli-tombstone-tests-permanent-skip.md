---
title: "dalli: port tombstone option validation and park the invalidate tests"
status: in-progress
updated: 2026-12-26
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity", "dalli-client-get-with-metadata-partial"]
deps-rfc: []
est-loc: 330
priority: null
pr: trails#11873
claim: "2026-12-26T01:44:42Z"
assignee: "dalli-release-vivify-race-on-set-and-delete"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Only a tombstone itself needs meta's invalidate (`I`) flag. Port the tests on plain removal, option validation and empty input. Tests that read a tombstone back become `PERMANENT-SKIP`. A valid `invalidate: true` raises `NotImplementedError`, as unix-socket servers do, so that it never silently becomes a plain delete.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_cache_result.rb` (2)
  - reports a tombstoned item as stale rather than missing
  - reports a tombstoned item as stale rather than missing
- `integration/test_get_multi_with_metadata.rb` (1)
  - reports a tombstoned item as stale rather than missing
- `integration/test_tombstone.rb` (21)
  - removes the item entirely without invalidate
  - leaves a readable stale item when invalidating
  - drops the payload but keeps the marker with invalidate and drop_value
  - does not mark the item stale for drop_value alone
  - expires the tombstone after tombstone_ttl
  - reports the tombstone TTL through return_ttl_remaining
  - honors CAS alongside invalidate
  - tombstones every key in the batch via the pipelined path
  - tombstones every key in the batch via the single-server path
  - still removes keys outright without invalidate
  - drops the payload in bulk with drop_value
  - counts tombstoned keys the same as deleted ones
  - excludes keys that did not exist from the count
  - raises for tombstone_ttl without invalidate
  - rejects bad options before touching the connection
  - returns 0 for an empty key list
  - raises ArgumentError
  - does not close the connection
  - raises ArgumentError without closing the connection
  - parses a String in base 10, and raises ArgumentError for NaN, like the other TTLs
  - raises ArgumentError for a tombstone_ttl memcached cannot hold without closing the connection

API members missing per `pnpm parity:api --package dalli --missing --arity --inheritance` on a clean build of `f6b0aa36fe`:

- `protocol/base.rb`: `tombstone_kwargs`

trails#11688 scope-skipped it in `packages/dalli/parity.config.ts`, so `--missing` does not list it until its name leaves that row.

## Acceptance criteria

- [ ] Each listed member is implemented over memjs with the upstream behaviour, apart from any difference the Context states, and `pnpm parity:api --package dalli --missing` no longer lists it.
- [ ] `tombstone_kwargs` is gone from the `protocol/base.rb` `scopedSkipGroups` row, and `docs/ruby-ts-conventions.md` is regenerated.
- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
