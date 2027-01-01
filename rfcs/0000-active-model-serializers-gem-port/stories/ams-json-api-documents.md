---
title: "The JSON:API adapter: documents, resources and links"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: json-api
packages: ["active-model-serializers"]
deps: ["ams-json-adapter-options", "ams-caching"]
deps-rfc: []
est-loc: 1040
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

Some of these tests and later ones read the app's routes. Until `ams-railtie` lands, test support
builds a route set and sets `SerializationContext.urlHelpers` and `defaultUrlOptions` by hand.

`json_api.rb` is ported here without two branches, since an import of a file that does not exist yet
does not compile: `failure_document`, which calls `Error`, goes to `ams-json-api-errors`, and the body
of `pagination_links_for`, which builds `PaginationLinks`, to `ams-json-api-pagination`.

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

`vendor/active_model_serializers/v0.10.16/lib/active_model/`:

- `serializer.rb` (`link`, `meta` and `type`, about 20 lines)

`vendor/active_model_serializers/v0.10.16/test/adapter/json_api/`:

- `json_api_test.rb` (30 lines, 1 test)
- `collection_test.rb` (91 lines, 2 tests)
- `belongs_to_test.rb` (145 lines, 6 tests)
- `has_many_test.rb` (156 lines, 8 tests)
- `has_one_test.rb` (69 lines, 3 tests)
- `toplevel_jsonapi_test.rb` (73 lines, 6 tests)

## Acceptance criteria

- [ ] The `json_api` cases that `ams-associations` and `ams-json-adapter-options` left for this story are added.
- [ ] Two resources with the same `id` and `type` appear once.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
