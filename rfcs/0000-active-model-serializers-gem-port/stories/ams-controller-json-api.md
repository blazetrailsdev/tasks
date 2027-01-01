---
title: "render json: with the JSON:API adapter"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: controllers
packages: ["active-model-serializers"]
deps:
  [
    "ams-controller-rendering",
    "ams-json-api-errors",
    "ams-json-api-pagination",
    "ams-json-api-deserialization",
  ]
deps-rfc: []
est-loc: 750
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The controller tests for the JSON:API adapter: choosing it for one render, included records,
errors, sparse fields, pagination and parsing a request.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/test/action_controller/`:

- `adapter_selector_test.rb` (52 lines, 3 tests)

`vendor/active_model_serializers/v0.10.16/test/action_controller/json_api/`:

- `deserialization_test.rb` (101 lines, 2 tests)
- `errors_test.rb` (35 lines, 1 test)
- `fields_test.rb` (61 lines, 1 test)
- `linked_test.rb` (179 lines, 9 tests)
- `pagination_test.rb` (108 lines, 7 tests)
- `transform_test.rb` (176 lines, 3 tests)

## Acceptance criteria

- [ ] The cases that `ams-controller-rendering` left for this story are added.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
