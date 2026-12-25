---
title: "dalli: port the get_with_metadata tests in test_thundering_herd.rb"
status: in-progress
updated: 2026-12-25
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps: ["dalli-client-get-with-metadata-partial", "dalli-exclude-wire-layer-from-parity"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11838
claim: "2026-12-25T02:14:31Z"
assignee: "dalli-port-rack-session-tests"
blocked-by: null
closed-reason: null
---

## Context

Operator ruling 2026-12-21 (RFC 0398 rewrite): `@blazetrails/dalli` stays a wrapper over npm `memjs`. dalli's wire layer is not ported; client methods that need the meta protocol are emulated over memjs with binary-protocol operations (`protocol/base.ts` already builds its own frames), and an assertion that only the meta wire can satisfy is a `PERMANENT-SKIP` citing the `docs/porting/out-of-scope.md` section added by `dalli-exclude-wire-layer-from-parity`.

The rest of `test_thundering_herd.rb`: the `get_with_metadata` tests, and the tests that build or send meta requests directly ("formats meta\_…", `get_with_recache`, `delete_stale`). The second group exercises the excluded wire layer and becomes `PERMANENT-SKIP`, as do tests that need `hit_before`, `last_access`, `ttl_remaining` or early recache.

Missing per `pnpm parity:test --package dalli --missing --cached` on trails `f6b0aa36fe` (`vendor/dalli/v5.5.0/test/`):

- `integration/test_thundering_herd.rb` (27)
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

## Acceptance criteria

- [ ] Each listed test is ported and running, or parked under a `PERMANENT-SKIP:` line whose reason cites `docs/porting/out-of-scope.md` or `docs/porting/runtime-facts.md`.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
