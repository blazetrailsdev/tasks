---
title: "mem-cache-store.test.ts: memcached's one-second clock expires a 1s entry early"
status: in-progress
updated: 2026-12-27
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11962
claim: "2026-12-27T20:19:04Z"
assignee: "generated-app-installs-rc-packages-over-the-release"
blocked-by: null
closed-reason: null
---

## Context

`Action Cable Redis Tests` failed once on trails#11841, which does not touch the
cache store or dalli
([job](https://github.com/blazetrailsdev/trails/actions/runs/51721579024/job/159889776255)).
One of 237 tests failed:

```text
× MemCacheStoreTest > coder is used during handle expired entry when expired  8ms
AssertionError: expected +0 to be 1
  cache-store-coder-behavior.ts:122  (coder.loadedEntries.length)
```

The test (`packages/activesupport/test/cache/behaviors/cache-store-coder-behavior.ts:108`)
writes `foo` with `expiresIn: 1 second`, travels 2 seconds ahead, and expects
`fetch` to load the stale entry from memcached. The travel moves only our clock.
The write passes no `raceConditionTtl`, so
`packages/activesupport/lib/cache/mem-cache-store.ts:162` sends memcached a TTL of
1, as `mem_cache_store.rb:209` does. memcached's clock ticks once a second, so when
a tick falls between the write and the read, the entry is already gone and
`fetch` sees a miss.

Measured against `memcached:1.6`, 25 seconds per row, one `set` then one `get`:

| TTL | wait before the read | reads | misses |
| --- | -------------------- | ----- | ------ |
| 1   | 4 ms                 | 3784  | 24     |
| 1   | 50 ms                | 467   | 24     |
| 1   | 200 ms               | 123   | 24     |
| 2   | 50 ms                | 466   | 1      |
| 301 | 50 ms                | 467   | 0      |

That is one miss per tick, whatever the read rate.

The `ECONNRESET` warnings in the same log are unrelated, despite this story's id:
`mem-cache-store.trails.test.ts:52` and `:79` inject them on purpose.

Rails has the same race: `cache_store_coder_behavior.rb:97` in
`vendor/rails/v8.1.4.1/activesupport/test/cache/behaviors/` has the same body, and
the store code matches. So neither the store nor the TTL it sends should change.

## Acceptance criteria

- [ ] The test no longer depends on where in memcached's second it starts, for
      example by having the memcached host start it just after a tick.
- [ ] The shared test keeps its Rails name, body and assertions; no retry or skip.
- [ ] `lib/cache/mem-cache-store.ts` still sends the TTL Rails sends.
- [ ] Other tests that write a 1-second entry to memcached and read it back are
      checked for the same race.
- [ ] The test passes 1,000 runs in a row against a local memcached; before the
      fix, a loop of that size fails at least once.
