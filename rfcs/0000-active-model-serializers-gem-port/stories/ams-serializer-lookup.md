---
title: "Find the serializer and the adapter for an object"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: core
packages: ["active-model-serializers"]
deps: ["ams-model-and-lint"]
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

`Post` is serialized by `PostSerializer`, found by name through four lookups: inside the calling
serializer, in the controller's namespace, in the model's namespace, and at the top level. Then
the superclass is tried. Adapters are found by name as well.

- The lookup is `safeConstantize` on a computed name, as in
  `packages/pundit/lib/policy-finder.ts:28`. A nested serializer is a constant on its owner.
- Results, misses included, are cached in `serializers_cache`, by class name. Two anonymous
  classes must not share an entry: see what `expand_cache_key` gives for them in Ruby.
- `respond_to?(:to_ary)` picks the collection serializer. Relations and collection proxies must
  take that branch without being loaded.
- Each subclass gets its own copy of `config`, `_attributes_data`, `_reflections` and `_links`.
  JS has no `inherited` hook, so the copy is made at the subclass's first own write
  (docs/porting/class-model.md). In Ruby, an attribute added to the parent after the subclass is
  defined never reaches the subclass, while a parent's later `config` change does. Here such an
  attribute does reach a subclass that has written nothing yet. The README says so.
- `Adapter::Base.inherited` registers every adapter. JS has no such hook, so each adapter of the gem
  registers itself in its own file, and an app calls `register` for its own. The README says so.
- An adapter name is normalized by `underscore`, so `"jsonApi"` and `"json_api"` both work.

`poro.rb` is the fixture file of nearly every test. Its models land here, with the attribute lines of
its serializers left for `ams-attributes`, `PaginatedSerializer` for `ams-collections`, the
association lines for `ams-associations` and the `cache` lines for `ams-caching`. `CollectionSerializerTest` in `serializer_for_test.rb` waits for
`ams-collections`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/`:

- `lookup_chain.rb` (41 lines)
- `adapter.rb` (65 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/adapter/`:

- `base.rb` (50 lines)
- `null.rb` (9 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model/serializer/`:

- `null.rb` (15 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model/`:

- `serializer.rb` (configuration and `serializer_for` to `get_serializer_for`, about 80 lines)

`vendor/active_model_serializers/v0.10.16/test/fixtures/`:

- `poro.rb` (185 lines)

`vendor/active_model_serializers/v0.10.16/test/serializers/`:

- `serializer_for_test.rb` (114 lines, 14 tests)

`vendor/active_model_serializers/v0.10.16/test/adapter/`:

- `null_test.rb` (18 lines, 2 tests)

`vendor/active_model_serializers/v0.10.16/test/`:

- `poro_test.rb` (7 lines)

## Acceptance criteria

- [ ] Trails-only: an adapter is found by name, by class and through `register`. The upstream tests of this come in `ams-adapter-lookup-specs`.
- [ ] Changing `config`, attributes, reflections or links on a subclass changes neither its parent nor its siblings. A parent's later `config` change is seen by the subclass, unless the subclass set that key.
- [ ] An unknown adapter raises `UnknownAdapterError` with the upstream message.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
