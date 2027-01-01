---
title: "Adapter lookup and configuration tests"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: json-api
packages: ["active-model-serializers"]
deps: ["ams-json-api-documents"]
deps-rfc: []
est-loc: 290
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

These test code from `ams-serializer-lookup`, but they name every adapter and the collection
serializer, so they run once those exist.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/test/active_model_serializers/`:

- `adapter_for_test.rb` (175 lines, 23 tests)

`vendor/active_model_serializers/v0.10.16/test/`:

- `adapter_test.rb` (57 lines, 7 tests)

`vendor/active_model_serializers/v0.10.16/test/serializers/`:

- `configuration_test.rb` (34 lines, 5 tests)

## Acceptance criteria

- [ ] `"jsonApi"`, `"json_api"` and `"JsonApi"` all find the JSON:API adapter.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
