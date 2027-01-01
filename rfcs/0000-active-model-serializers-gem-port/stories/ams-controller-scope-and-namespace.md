---
title: "The serialization scope and namespaced controllers"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: controllers
packages: ["active-model-serializers"]
deps: ["ams-controller-rendering"]
deps-rfc: []
est-loc: 480
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`serialization_scope :current_admin` picks the scope method and gives the serializer a method of
that name. A controller in `Api::V2` looks for `Api::V2::PostSerializer` first, through
`module_parent`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/test/action_controller/`:

- `serialization_scope_name_test.rb` (203 lines, 13 tests)
- `namespace_lookup_test.rb` (171 lines, 9 tests)
- `lookup_proc_test.rb` (38 lines, 1 tests)

## Acceptance criteria

- [ ] `serializationScope(":currentAdmin")` gives the serializer `currentAdmin()`, unless it already has one.
- [ ] A controller in `app/controllers/api/v2/` finds the serializer in `app/serializers/api/v2/` in a generated app.
- [ ] Every test above is ported under its upstream name and passes, less those RFC § 9 sends to a later story.
