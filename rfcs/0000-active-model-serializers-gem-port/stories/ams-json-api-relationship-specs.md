---
title: "JSON:API: relationships, types and links"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: json-api
packages: ["active-model-serializers"]
deps: ["ams-json-api-documents"]
deps-rfc: []
est-loc: 760
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Relationship objects with data, links and meta, the resource type and its settings, and the
`jsonapi_use_foreign_key_on_belongs_to_relationship` setting, which writes a `belongs_to` from its
foreign key without loading the record.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/test/adapter/json_api/`:

- `relationship_test.rb` (371 lines, 19 tests)
- `type_test.rb` (162 lines, 16 tests)
- `links_test.rb` (102 lines, 4 tests)
- `resource_meta_test.rb` (90 lines, 5 tests)

## Acceptance criteria

- [ ] Trails-only: with that setting on, a `belongsTo` runs no query.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
