---
title: "The deprecated names"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: tools
packages: ["active-model-serializers"]
deps: ["ams-json-api-documents"]
deps-rfc: []
est-loc: 230
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`ActiveModel::SerializableResource` and `ActiveModel::Serializer::Adapter::*` still work in
0.10.16 and warn. The old adapter classes are `DelegateClass`es, which ruby-compat has
(`packages/ruby-compat/lib/delegate.ts`).

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/active_model/`:

- `serializable_resource.rb` (9 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model/serializer/`:

- `adapter.rb` (20 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model/serializer/adapter/`:

- `attributes.rb` (15 lines)
- `base.rb` (15 lines)
- `json.rb` (15 lines)
- `json_api.rb` (15 lines)
- `null.rb` (15 lines)

`vendor/active_model_serializers/v0.10.16/test/adapter/`:

- `deprecation_test.rb` (88 lines, 10 tests)

## Acceptance criteria

- [ ] `test_deprecation`, which `ams-attributes` left for this story, is added to `serializable_resource_test.rb`.
- [ ] Each warning names the replacement and the file and line of the caller, as upstream.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
