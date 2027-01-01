---
title: "The JSON:API adapter: documents, resources and links"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: json-api
packages: ["active-model-serializers"]
deps: ["ams-associations", "ams-rendering-events", "ams-caching"]
deps-rfc: []
est-loc: 1130
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The adapter that writes [JSON:API](https://jsonapi.org) documents: `data`, `included`, `links` and
`meta`. Keys are dashed by default.

- `process_resource` adds each `{ id, type }` to a `Set`, and Ruby compares hashes by value. Use
  ruby-compat's `Hash` or a key made from both.
- The order of `included` is the order of the walk, so relationships are awaited one at a time.
- `data_for` uses `break nil` inside a block that the cache runs. The port returns early instead,
  and must not write that `nil` to the cache.
- A `link` block is `instance_eval`ed on the `Link`, which has the app's route helpers. Here it gets
  the link as its argument: `this.link("self", (link) => link.href(postUrl(link.object)))`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/adapter/`:

- `json_api.rb` (165 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/adapter/json_api/`:

- `jsonapi.rb` (25 lines)
- `resource_identifier.rb` (55 lines)
- `relationship.rb` (81 lines)
- `link.rb` (36 lines)
- `meta.rb` (22 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model/serializer/`:

- `link.rb` (7 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/`:

- `serialization_context.rb` (35 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model/`:

- `serializer.rb` (`link`, `meta` and `type`, about 20 lines)

`vendor/active_model_serializers/v0.10.16/test/adapter/json_api/`:

- `json_api_test.rb` (30 lines, 1 tests)
- `collection_test.rb` (91 lines, 2 tests)
- `belongs_to_test.rb` (145 lines, 6 tests)
- `has_many_test.rb` (156 lines, 8 tests)
- `has_one_test.rb` (69 lines, 3 tests)
- `toplevel_jsonapi_test.rb` (73 lines, 6 tests)

`vendor/active_model_serializers/v0.10.16/test/active_model_serializers/`:

- `serialization_context_test_isolated.rb` (58 lines, 6 tests)

## Acceptance criteria

- [ ] The tests of earlier files that name the JSON:API adapter (RFC § 9) are added here.
- [ ] Two resources with the same `id` and `type` appear once.
- [ ] Every test above is ported under its upstream name and passes, less those RFC § 9 sends to a later story.
