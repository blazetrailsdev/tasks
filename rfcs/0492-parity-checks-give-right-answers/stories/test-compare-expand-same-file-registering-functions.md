---
title: "test-compare: credit its registered by a same-file function to the calling describe"
status: ready
updated: 2027-01-01
rfc: "0492-parity-checks-give-right-answers"
cluster: test-comparison
packages: ["activesupport", "app-parity", "parity"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails' `RedisCacheStoreWithDistributedRedisTest` is a 4-line subclass of `RedisCacheStoreCommonBehaviorTest` that overrides `lookup_store` (vendor/rails/v8.1.4.1/activesupport/test/cache/stores/redis_cache_store_test.rb:306-310). trails#11580 had to write the subclass out as a ~125-line verbatim copy of the parent describe in `packages/activesupport/test/cache/stores/redis-cache-store.test.ts`, because test-compare's TS extractor (`packages/app-parity/lib/test-compare/extract-ts-core.ts`) walks `it`s lexically. It does not expand a same-file function that registers `it`s when that function is called inside a `describe`. With the body in one function called from both describes, `parity:test --missing` reported 10 wrong-describe + 10 missing. The cross-file form (`REQUIRED_TEST_MODULES`) already expands into the caller's describe. The same-file form does not.

## Acceptance criteria

- [ ] A same-file function whose body registers `it`s, called inside a `describe`, credits those tests to the calling describe, once per call site, as `REQUIRED_TEST_MODULES` does across files.
- [ ] `RedisCacheStoreWithDistributedRedisTest` converges to a call of the shared body with the overridden `lookupStore` options, and `RedisDistributedConnectionPoolBehaviorTest` follows the same shape. `parity:test` counts for redis_cache_store_test.rb stay the same.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`extractTestsFromSource` on a same-file function that registers one `it`, called from two describes, answers one test with no describe. The extractor is now `packages/app-parity/lib/test-compare/extract-ts-core.ts`.
