---
title: "MemCacheStore#read_multi_entries sends one get per key where Rails calls get_multi"
status: in-progress
updated: 2026-12-09
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11314
claim: "2026-12-09T23:20:48Z"
assignee: "evented-file-update-checker-paths-are-pathnames"
blocked-by: null
closed-reason: null
---

## Context

Surfaced by trails#10984.

Rails reads many keys in one round trip:
`raw_values = @data.with { |c| c.get_multi(keys_to_names.keys) }`
(`vendor/rails/v8.0.5.2/activesupport/lib/active_support/cache/mem_cache_store.rb`,
`read_multi_entries`, `:225-246`).

memjs 1.3.2 has no multi-get, so
`packages/activesupport/lib/cache/mem-cache-store.ts` `readMultiEntries` sends one `get` per key
through `Promise.all`. The result is the same set of values, but it is N requests where Rails
makes one, and the body does not make the `get_multi` call. No receipt marks it: the call gate
rejects `@missingRailsCall get_multi` as stale because Dalli is not a ported package.

The same client is used by `@blazetrails/rack-cache` (trails#10573), so a change of client or a
multi-get built on memjs's binary protocol (`getkq` / `noop`) applies to both.

## Acceptance criteria

- `readMultiEntries` fetches every key with one client call named for Dalli's `get_multi`
  (a memjs release that has it, a multi-get over memjs's protocol primitives, or another
  memcached client used by both activesupport and rack-cache).
- "can read multi entries raw values from dalli store" and the shared `read_multi` behaviors
  still pass against a real memcached.
