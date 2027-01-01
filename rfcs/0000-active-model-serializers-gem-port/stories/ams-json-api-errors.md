---
title: "JSON:API error documents"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: json-api
packages: ["active-model-serializers"]
deps: ["ams-json-api-documents"]
deps-rfc: []
est-loc: 140
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A record with errors, rendered with `ErrorSerializer`, becomes an `errors` array with a JSON
pointer for each message.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/adapter/json_api/`:

- `error.rb` (38 lines)

`vendor/active_model_serializers/v0.10.16/test/adapter/json_api/`:

- `errors_test.rb` (63 lines, 4 tests)

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/adapter/`:

- `json_api.rb` (`failure_document` and its call, about 14 lines)

## Acceptance criteria

- [ ] `failure_document` in `json_api.rb`, which `ams-json-api-documents` left out, is ported.
- [ ] `SerializableResourceErrorsTest` (2 tests), which `ams-attributes` left for this story, is added to `serializable_resource_test.rb`.
- [ ] An error on `base` gives the same pointer as upstream.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
