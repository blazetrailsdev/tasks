---
title: "Attributes, fieldsets and SerializableResource"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: core
packages: ["active-model-serializers"]
deps: ["ams-serializer-lookup"]
deps-rfc: []
est-loc: 870
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A serializer with attributes and no associations, end to end, through the `attributes` and
`json` adapters.

- **Names** follow RFC § 2: `attributes("author_name")` writes the key `author_name`, and reads
  `authorName` on the serializer or the object when neither has `author_name`.
- **Values and conditions are awaited** (RFC § 3). An unawaited `if:` is a promise, which is
  truthy, so the attribute would be sent to everyone.
- **A String condition** is Ruby source in the gem (`instance_eval(condition)`), as in
  `unless: 'object.false'` in its tests. The port does not evaluate source. It reads a String as
  method names joined by dots, and raises `ArgumentError` for anything else.
- `throw :no_serializer` runs across awaits. `kernelCatch` in ruby-compat supports that.
- `transform_key_casing!` changes the hash in place.

Left for later stories (RFC § 9):

- In `serializable_resource_test.rb`, the two tests of `SerializableResourceErrorsTest` go to
  `ams-json-api-errors`, and `test_deprecation` to `ams-deprecated-names`.
- In `serializable_resource.rb`, `include Logging` and the three `notify` lines go to
  `ams-rendering-events`.
- In `serializer.rb`, the two cached branches of `attributes_hash` go to `ams-caching`.

`SerializationContext` is here because both the controller module and the JSON:API adapter build on
it, and neither depends on the other. Its tests boot an app, so they come in `ams-railtie`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/active_model/serializer/`:

- `field.rb` (65 lines)
- `attribute.rb` (7 lines)
- `fieldset.rb` (25 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/`:

- `serializable_resource.rb` (59 lines)
- `serialization_context.rb` (35 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/adapter/`:

- `attributes.rb` (30 lines)
- `json.rb` (18 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model/`:

- `serializer.rb` (the attribute macros and the instance methods for attributes, about 90 lines)

`vendor/active_model_serializers/v0.10.16/test/support/`:

- `serialization_testing.rb` (63 lines)

`vendor/active_model_serializers/v0.10.16/test/serializers/`:

- `attribute_test.rb` (124 lines, 11 tests)
- `attributes_test.rb` (44 lines, 6 tests)
- `fieldset_test.rb` (19 lines, 2 tests)
- `options_test.rb` (27 lines, 2 tests)
- `root_test.rb` (18 lines, 2 tests)
- `read_attribute_for_serialization_test.rb` (68 lines, 4 tests)

`vendor/active_model_serializers/v0.10.16/test/`:

- `serializable_resource_test.rb` (70 lines, 8 tests)

`vendor/active_model_serializers/v0.10.16/test/adapter/`:

- `attributes_test.rb` (33 lines, 2 tests)

## Acceptance criteria

- [ ] Trails-only: `SerializationContext` takes its URL, without the query string, and its query parameters from a request.
- [ ] Trails-only: an `if:` whose function answers a promise of `false` leaves the attribute out, and `unless:` the reverse.
- [ ] Trails-only: attributes are computed one at a time, in order, and an async method's value is awaited before it reaches the hash.
- [ ] A serializer's `object` is typed: `Serializer<Post>`.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
