---
title: "dalli: port thundering-herd integration tests (2/2)"
status: ready
updated: 2026-12-21
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps: ["dalli-client-fetch-with-lock-add-emulation", "dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_thundering_herd.rb` (17)
  - raises ArgumentError for a non-Integer vivify_ttl without closing the connection
  - raises ArgumentError for a non-Integer recache_ttl without closing the connection
  - supports recache_ttl option for early recache
  - returns hit status when requested
  - returns last access time when requested
  - supports skip_lru_bump option
  - does not include optional metadata fields when not requested
  - returns the remaining TTL when requested
  - returns -1 as the remaining TTL for an item stored without an expiry
  - reports a miss for a key that does not exist
  - does not report a stored value as a miss
  - distinguishes a stored nil from a miss
  - regenerates value on cache miss
  - returns cached value without calling block
  - requires a block
  - works with complex values
  - only allows one client to regenerate

## Acceptance criteria

- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
