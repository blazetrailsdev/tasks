---
title: "The caching test suite"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: caching
packages: ["active-model-serializers"]
deps: ["ams-active-record-models", "ams-json-api-documents"]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The gem's largest test file. It uses a `MemoryStore`, real records and frozen time.

The gem's cache has two wrong answers, both reproduced on 0.10.16 (RFC § 5): `fields` and `if:`
are not part of the key. The port keeps them (Open question 3), so this story pins them in
trails-only tests, and the README warns about them.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/test/`:

- `cache_test.rb` (610 lines, 43 tests)

## Acceptance criteria

- [ ] Trails-only: a test records that a render with `fields` fills the cache entry that a later full render reads.
- [ ] Trails-only: a test records that an attribute with an `if:` on `scope` is cached for every scope.
- [ ] Trails-only: two renders that miss the cache at once both answer the right value.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
