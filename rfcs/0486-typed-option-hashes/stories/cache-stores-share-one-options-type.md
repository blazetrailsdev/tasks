---
title: "Every cache store method takes CacheOptions"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: other-packages
packages: ["activesupport"]
deps: ["form-field-helpers-type-their-options"]
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12171
claim: "2027-01-01T15:34:17Z"
assignee: "complete-rfc-486-in-one-pr-a47e"
blocked-by: null
closed-reason: null
---

## Context

Active Support has two types for the same hash. `CacheOptions` (`packages/activesupport/lib/cache/index.ts:6`) names `expiresIn`, `namespace`, `compress` and others, and allows more keys. `StoreOptions` (`cache/store.ts:69`) is `Record<string, unknown>`.

The abstract store and `NullStore` use the first. `increment`, `decrement` and `deleteMatched` in `file-store.ts`, `mem-cache-store.ts` and `redis-cache-store.ts` use the second, as do `clear` and `cleanup` in some of them. So an app that holds a `RedisCacheStore` gets no completion for `expiresIn` in `increment`.

## Acceptance criteria

- Public methods of the three stores and of `cache/strategy/local-cache.ts` take `CacheOptions`, or a type that extends it where the store reads more keys.
- `CacheOptions` names every key in `UNIVERSAL_OPTIONS` in the vendored `active_support/cache.rb`, and every key `merged_options` and `Entry` read there. It stays open: a store can define its own.
- `StoreOptions` is left only on `@internal`, private and protected members, or is gone.
- `packages/activesupport/dx-tests/readme.test-d.ts` covers `increment` with `expiresIn` on a file store, and `compress: "yes"` rejected.
- No run-time change.
