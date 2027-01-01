---
title: "Find the serializer and the adapter for an object"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: core
packages: ["active-model-serializers"]
deps: ["ams-model-and-lint"]
deps-rfc: []
est-loc: 980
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
  (docs/porting/class-model.md).
- An adapter name is normalized by `underscore`, so `"jsonApi"` and `"json_api"` both work.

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
- `serializer_for_with_namespace_test.rb` (74 lines, 5 tests)
- `configuration_test.rb` (34 lines, 5 tests)

`vendor/active_model_serializers/v0.10.16/test/active_model_serializers/`:

- `adapter_for_test.rb` (175 lines, 23 tests)

`vendor/active_model_serializers/v0.10.16/test/`:

- `adapter_test.rb` (57 lines, 7 tests)

`vendor/active_model_serializers/v0.10.16/test/adapter/`:

- `null_test.rb` (18 lines, 2 tests)

## Acceptance criteria

- [ ] Changing `config`, attributes, reflections or links on a subclass changes neither its parent nor its siblings, including when the parent changes after the subclass is defined.
- [ ] An unknown adapter raises `UnknownAdapterError` with the upstream message.
- [ ] Every test above is ported under its upstream name and passes, less those RFC § 9 sends to a later story.
