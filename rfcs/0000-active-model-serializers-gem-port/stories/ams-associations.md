---
title: "belongsTo, hasOne and hasMany in serializers"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: core
packages: ["active-model-serializers"]
deps: ["ams-collections"]
deps-rfc: []
est-loc: 1150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Associations are read lazily, and in trails a read is a promise. `LazyAssociation`'s `object`,
`serializer` and `virtual_value` become async, and so does everything that reads them.

- **Each block gets the serializer first, then the reflection**, where Ruby `instance_exec`s it on
  the reflection: `this.hasMany("comments", {}, (serializer, reflection) => …)`.
- **`:nil` means "no value from the block".** `link`, `meta` and `include_data` return it. In the
  port they return a private marker, never a string, and a block that returns `undefined` counts
  as the marker. `null` is still a value.
- `Reflection#value` stores the object and scope on the reflection. Each serializer has its own
  copy (`deep_dup`), so parallel renders do not share them. Keep that copy.
- `defined?(@object)` guards a value that may be `nil`. A `??=` would read it twice.

The tests in `associations_test.rb` that use `ARModels` go to `ams-active-record-models`, and those
that render `json_api` to `ams-json-api-documents` (RFC § 9).

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/active_model/serializer/`:

- `association.rb` (46 lines)
- `lazy_association.rb` (76 lines)
- `reflection.rb` (74 lines)
- `belongs_to_reflection.rb` (9 lines)
- `has_many_reflection.rb` (9 lines)
- `has_one_reflection.rb` (6 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model/`:

- `serializer.rb` (the association macros and instance methods, about 70 lines)

`vendor/active_model_serializers/v0.10.16/test/serializers/`:

- `associations_test.rb` (452 lines, 21 tests)
- `association_macros_test.rb` (28 lines, 3 tests)
- `serializer_for_with_namespace_test.rb` (74 lines, 5 tests)
- `serialization_test.rb` (48 lines, 5 tests)

`vendor/active_model_serializers/v0.10.16/test/adapter/json/`:

- `belongs_to_test.rb` (38 lines, 3 tests)
- `has_many_test.rb` (49 lines, 2 tests)
- `fields_test.rb` (55 lines, 2 tests)

`vendor/active_model_serializers/v0.10.16/test/adapter/`:

- `json_test.rb` (41 lines, 2 tests)

## Acceptance criteria

- [ ] The two tests and the `has_many` line that `ams-collections` left for this story are added, and the association lines of `poro.rb`.
- [ ] Trails-only: two renders of one serializer class at the same time, each with a slow association block, get their own objects and scopes.
- [ ] Trails-only: a `belongsTo` on a record whose association is a promise serializes the record, and a missing one is `null`.
- [ ] An association's object is read once per render.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
