---
title: "Create @blazetrails/active-model-serializers"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: setup
packages: ["active-model-serializers"]
deps: ["case-transform-gem-port", "jsonapi-renderer-include-directive"]
deps-rfc: []
est-loc: 330
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The package, its namespaces, its logger, and the two small files that need no serializer.

- It defines constants in three namespaces: `ActiveModelSerializers`, `ActiveModel.Serializer`
  and `ActionController.Serialization`. `ActiveModel.Serializers`, with an s, is Rails' own and is
  already in `@blazetrails/activemodel`.
- `location_of_caller` reads `caller[1]`. `callerLocations` in `activesupport` is the trails form.
- `default_include_directive` is memoized on the module, so a config change after the first use
  has no effect. Upstream does the same.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/`:

- `active_model_serializers.rb` (50 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/`:

- `deprecate.rb` (24 lines)
- `json_pointer.rb` (12 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model/serializer/`:

- `version.rb` (5 lines)

`vendor/active_model_serializers/v0.10.16/test/active_model_serializers/`:

- `json_pointer_test.rb` (19 lines, 3 tests)

`vendor/active_model_serializers/v0.10.16/test/`:

- `logger_test.rb` (16 lines, 2 tests)
- `test_helper.rb` (43 lines)

## Acceptance criteria

- [ ] `packages/active-model-serializers` exists, is published and parity-enrolled, with both comparisons on. It depends on `activemodel`, `actionpack`, `activesupport`, `ruby-compat` and the two new packages. `trailties` is an optional peer.
- [ ] The files in RFC § Non-goals are `PERMANENT` `unportedFiles` rows, each with its reason. `test/support/rails5_shims.rb` and `ruby_2_6_rails_4_2_patch.rb` are among them.
- [ ] `pnpm guards` is green.
- [ ] Every test above is ported under its upstream name and passes, less those RFC § 9 sends to a later story.
