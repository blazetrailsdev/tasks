---
title: "cache, cacheIf and cacheUnless take the cache store's options"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: view-helpers
packages: ["actionview"]
deps: ["cache-stores-share-one-options-type"]
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12171
claim: "2027-01-01T15:34:17Z"
assignee: "complete-rfc-486-in-one-pr-a47e"
blocked-by: null
closed-reason: null
---

## Context

`cache`, `cacheIf` and `cacheUnless` (`packages/actionview/lib/helpers/cache-helper.ts:49,78,94`) take `options: Record<string, unknown>`, so `cache(post, { expiresIn: … })` gets no completion.

These hashes are passed on. `cache` in `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/cache_helper.rb` reads only `skip_digest`. It then gives the whole hash to the controller's `read_fragment` and `write_fragment`, which give it to the cache store. In trails those two already take `CacheOptions` (`packages/actionpack/lib/abstract-controller/caching/fragments.ts:118,133`). `cacheIf` and `cacheUnless` call `cache`.

`cache-stores-share-one-options-type` completes `CacheOptions`, so this story waits for it.

## Acceptance criteria

- The three take one type: Active Support's `CacheOptions` and `skipDigest`. It is not a copy, and it stays open, because a store can define its own keys.
- `packages/actionview/dx-tests/cache-options.test-d.ts` covers `cache` with `expiresIn` and `skipDigest`, a store's own key accepted, and `expiresIn: "soon"` rejected.
- The `cache` calls in the repo's `.tse` views compile with no edit, or the PR says which were wrong.
- No run-time change.
