---
title: "CacheCoderTest's Compressor prefixes COMPRESSED: as Rails does"
status: draft
updated: 2026-12-15
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails' `CacheCoderTest::Compressor` (`vendor/rails/v8.1.4.1/activesupport/test/cache/cache_coder_test.rb:124-134`) is a module whose `deflate` returns `"COMPRESSED:" + Zlib.deflate(string)` and whose `inflate` strips that prefix with `delete_prefix!` before `Zlib.inflate`. The tests that use it (`:8`, `:57`, `:80`) can therefore tell a compressed payload from one that was left alone.

trails' `packages/activesupport/test/cache/cache-coder.test.ts:21` declares `const Compressor = { deflate: Zlib.deflate, inflate: Zlib.inflate }`, which is plain Zlib with no marker (left as it was in trails#11459).

## Acceptance criteria

- [ ] `Compressor` in `cache-coder.test.ts` prefixes `"COMPRESSED:"` on deflate and strips it on inflate, as Rails does, over binary bytes (`Uint8Array`).
- [ ] The CacheCoderTest compression tests pass with it.
