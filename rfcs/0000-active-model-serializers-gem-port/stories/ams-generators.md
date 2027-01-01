---
title: "trails generate serializer"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: tools
packages: ["active-model-serializers"]
deps: ["ams-railtie"]
deps-rfc: []
est-loc: 180
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`trails generate serializer Post title author:references` writes
`app/serializers/post-serializer.ts`. `generate resource` and `generate scaffold` run it too,
through a hook on `ResourceGenerator`.

`packages/jbuilder/lib/railtie.ts` shows the same kind of hook. An app with both packages gets
both a serializer and JSON views, as in Rails.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/generators/rails/`:

- `resource_override.rb` (9 lines)
- `serializer_generator.rb` (29 lines)

`vendor/active_model_serializers/v0.10.16/lib/generators/rails/templates/`:

- `serializer.rb.erb` (8 lines)

`vendor/active_model_serializers/v0.10.16/test/generators/`:

- `serializer_generator_test.rb` (64 lines, 6 tests)
- `scaffold_controller_generator_test.rb` (18 lines, 1 test)

## Acceptance criteria

- [ ] The generated file type-checks, imports its base class and declares the type of its object.
- [ ] `ApplicationSerializer` is the parent when the app has one.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
