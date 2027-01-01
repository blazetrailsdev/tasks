---
title: "belongsTo, hasOne and hasMany in serializers"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: core
packages: ["active-model-serializers"]
deps: ["ams-collections"]
deps-rfc: []
est-loc: 930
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

`vendor/active_model_serializers/v0.10.16/test/adapter/json/`:

- `belongs_to_test.rb` (38 lines, 3 tests)
- `has_many_test.rb` (49 lines, 2 tests)

## Acceptance criteria

- [ ] Trails-only: two renders of one serializer class at the same time, each with a slow association block, get their own objects and scopes.
- [ ] Trails-only: a `belongsTo` on a record whose association is a promise serializes the record, and a missing one is `null`.
- [ ] An association's object is read once per render.
- [ ] Every test above is ported under its upstream name and passes, less those RFC § 9 sends to a later story.
