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
- **A `__proto__` key** must be kept as data and must not set a prototype.
- A Symbol value is a data position, so it is a JS `Symbol.for` value. A Symbol key and a String
  key are both a plain string key.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/case_transform/b957f9c933/lib/`:

- `case_transform.rb` (58 lines)

`vendor/case_transform/b957f9c933/lib/case_transform/`:

- `version.rb` (3 lines)

`vendor/case_transform/b957f9c933/test/`:

- `test_helper.rb` (8 lines)

`vendor/case_transform/b957f9c933/test/transforms/`:

- `camel_lower_test.rb` (80 lines, 1 tests)
- `camel_test.rb` (80 lines, 1 tests)
- `dash_test.rb` (76 lines, 1 tests)
- `underscore_test.rb` (80 lines, 1 tests)

## Acceptance criteria

- [ ] `packages/case-transform` exists, is published and parity-enrolled, and both comparisons are on.
- [ ] Trails-only: keys named `constructor`, `toString` and `__proto__` come out of each transform as ordinary keys, and no prototype changes.
- [ ] `parity:api` and `parity:test` are at 100% for the package, with no baseline rows.
- [ ] Every test above is ported under its upstream name and passes, less those RFC § 9 sends to a later story.
