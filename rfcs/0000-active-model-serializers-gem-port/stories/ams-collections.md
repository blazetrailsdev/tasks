---
title: "CollectionSerializer and the error serializers"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: core
packages: ["active-model-serializers"]
deps: ["ams-attributes"]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`CollectionSerializer#initialize` maps over its records, which loads a relation. In trails that is
async, so it is built with `await CollectionSerializer.new(posts)` (docs/porting/promises.md,
RFC 0234). `ErrorsSerializer` maps an array that is already loaded and keeps its constructor.

- `json_key` calls `object.empty?` and `object.name`. On an unloaded relation `isEmpty` is a
  query, but the constructor has already loaded it.
- `ArraySerializer` is a deprecated name that warns from `new`.

Left for later stories (RFC § 9):

- In the `json` adapter's `collection_test.rb`, `test_with_serializer_option` and
  `test_include_multiple_posts` expect nested records, so they go to `ams-associations`.
- In `collection_serializer_test.rb`, the line `has_many :singular_models` goes to
  `ams-associations`. Every test in the file passes without it.
- In `collection_serializer.rb`, the `cache_read_multi` call goes to `ams-caching`.

`config.collection_serializer` gets its default here, and `PaginatedSerializer` is added to `poro.rb`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/active_model/serializer/`:

- `collection_serializer.rb` (68 lines)
- `array_serializer.rb` (11 lines)
- `error_serializer.rb` (12 lines)
- `errors_serializer.rb` (26 lines)

`vendor/active_model_serializers/v0.10.16/test/`:

- `collection_serializer_test.rb` (121 lines, 16 tests)
- `array_serializer_test.rb` (20 lines)

`vendor/active_model_serializers/v0.10.16/test/adapter/json/`:

- `collection_test.rb` (91 lines, 5 tests)

## Acceptance criteria

- [ ] `CollectionSerializerTest`, which `ams-serializer-lookup` left for this story, is added to `serializer_for_test.rb`.
- [ ] A relation is loaded once, by one query, however many times the serializer is read.
- [ ] An empty collection with no root raises `CannotInferRootKeyError` with the upstream message.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
