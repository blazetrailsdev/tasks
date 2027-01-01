---
title: "JSON:API: key transforms, sparse fields and polymorphic records"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: json-api
packages: ["active-model-serializers"]
deps: ["ams-json-api-documents"]
deps-rfc: []
est-loc: 790
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The tests of `key_transform` on whole documents, of `fields`, and of polymorphic associations on
all three adapters.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/test/adapter/json_api/`:

- `transform_test.rb` (473 lines, 16 tests)
- `fields_test.rb` (85 lines, 3 tests)

`vendor/active_model_serializers/v0.10.16/test/adapter/`:

- `polymorphic_test.rb` (202 lines, 8 tests)

## Acceptance criteria

- [ ] Types, attribute names, relationship names and error pointers are all transformed, as upstream.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
