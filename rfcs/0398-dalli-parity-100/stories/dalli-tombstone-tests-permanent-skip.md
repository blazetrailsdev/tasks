---
title: "dalli: park integration/test_tombstone.rb as PERMANENT-SKIP"
status: ready
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages: ["dalli"]
deps: ["dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs's binary operations, and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Tombstones depend on meta's invalidate (`I`) flag, which the binary protocol cannot express. Add the test file with each test parked as `it.skip` under a `PERMANENT-SKIP:` line that cites the wire-layer section.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `db4d4aa45b` (`vendor/dalli/v5.5.0/test/`):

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

## Acceptance criteria

- [ ] Each listed test is ported, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
