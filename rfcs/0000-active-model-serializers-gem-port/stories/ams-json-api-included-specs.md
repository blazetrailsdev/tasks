---
title: "JSON:API: included resources"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: json-api
packages: ["active-model-serializers"]
deps: ["ams-json-api-documents"]
deps-rfc: []
est-loc: 690
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`include: "author.posts"` and its nested forms, cycles between records, and
`include_data :if_sideloaded`, which loads an association only when it was asked for.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/test/adapter/json_api/`:

- `linked_test.rb` (391 lines, 10 tests)
- `include_data_if_sideloaded_test.rb` (180 lines, 9 tests)
- `has_many_explicit_serializer_test.rb` (80 lines, 5 tests)

## Acceptance criteria

- [ ] Trails-only: an association with `includeData("ifSideloaded")` that was not asked for is never read, and so runs no query.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
