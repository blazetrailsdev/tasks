---
title: "JSON:API pagination links"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: json-api
packages: ["active-model-serializers"]
deps: ["ams-json-api-documents"]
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

A collection with `current_page`, `total_pages` and `size` gets `self`, `first`, `prev`, `next` and
`last` links. `@blazetrails/kaminari` has those methods, and its `totalPages()` is async.

trails has no will_paginate. Its tests keep their names and use a small test class with the same
methods, since the code only asks what the collection responds to. `@blazetrails/pagy` keeps the
page apart from the records, so it gets no links, as in Ruby.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/adapter/json_api/`:

- `pagination_links.rb` (76 lines)

`vendor/active_model_serializers/v0.10.16/test/adapter/json_api/`:

- `pagination_links_test.rb` (193 lines, 12 tests)

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/adapter/`:

- `json_api.rb` (`pagination_links_for`, about 3 lines)

## Acceptance criteria

- [ ] `pagination_links_for` in `json_api.rb`, which `ams-json-api-documents` left out, is ported.
- [ ] The links of a kaminari relation are right when its count needs a query.
- [ ] `requestUrl` and the query parameters come from the serialization context, and a missing context raises `MissingSerializationContextError` with the upstream message.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
