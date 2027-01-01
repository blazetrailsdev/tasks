---
title: "Port case_transform as its own package"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: setup
packages: ["case-transform"]
deps: ["ams-vendor-sources"]
deps-rfc: []
est-loc: 480
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The whole gem is one file: five functions that rewrite the keys of a hash, an array of hashes,
a Symbol or a String.

- **The caches must be `Map`s.** Ruby memoizes each string in a Hash. On a plain JS object,
  `cache["constructor"]` answers a function, so a key named `constructor` would be rewritten to it.
  The keys come from request bodies through `jsonapi_parse`.
- **The caches never shrink in the gem.** Parsing 20,000 request bodies with new attribute names left
  20,000 entries (measured on 0.2). Cap each one (RFC § 5, Open question 4).
- **A `__proto__` key** must be kept as data and must not set a prototype.
- A Symbol value is a data position, so it is a JS `Symbol.for` value. A Symbol key and a String
  key are both a plain string key.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/case_transform/b957f9c933efa3894589af0ee7313660ebb552d8/lib/`:

- `case_transform.rb` (58 lines)

`vendor/case_transform/b957f9c933efa3894589af0ee7313660ebb552d8/lib/case_transform/`:

- `version.rb` (3 lines)

`vendor/case_transform/b957f9c933efa3894589af0ee7313660ebb552d8/test/`:

- `test_helper.rb` (8 lines)

`vendor/case_transform/b957f9c933efa3894589af0ee7313660ebb552d8/test/transforms/`:

- `camel_lower_test.rb` (80 lines, 1 test)
- `camel_test.rb` (80 lines, 1 test)
- `dash_test.rb` (76 lines, 1 test)
- `underscore_test.rb` (80 lines, 1 test)

## Acceptance criteria

- [ ] Trails-only: 100,000 distinct keys leave a bounded number of entries, and every result is still right.
- [ ] `packages/case-transform` exists, is published and parity-enrolled, and both comparisons are on.
- [ ] Trails-only: keys named `constructor`, `toString` and `__proto__` come out of each transform as ordinary keys, and no prototype changes.
- [ ] `parity:api` and `parity:test` are at 100% for the package, with no baseline rows.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
