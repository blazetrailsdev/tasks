---
title: "render json: uses serializers"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: controllers
packages: ["active-model-serializers", "actionpack"]
deps:
  [
    "ams-caching",
    "ams-json-adapter-options",
    "render-json-awaits-to-json",
    "json-encoder-raises-on-a-promise",
  ]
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

`render json: @post` picks `PostSerializer`. This is what most apps use the gem for.

- The module redefines `_render_with_renderer_json` and calls `super`. trails keeps that name as it
  is (`packages/actionpack/lib/action-controller/metal/renderers.ts:80`).
- **`get_serializer` becomes async**, because it reads the scope and builds the collection
  serializer. Upstream documents it as a method to call or override.
- **The scope is awaited.** It is `current_user` by default, and devise's `currentUser()` is async.
  A promise as `scope` is truthy, so `if: (s) => s.scope` would pass for a visitor who is not signed in.
- `render json: "text"`, a hash, or an object with no serializer is unchanged.
- The render options get types through `RenderExtensions`, as in
  `packages/inertia/lib/controller.ts:412`: `serializer`, `eachSerializer`, `adapter`, `include`,
  `fields`, `meta`, `scope`, `namespace` and the rest.

Until `ams-railtie` lands, test support includes the module in `ActionController::Base`. The tests of
`serialization_test.rb` that render `json_api` go to `ams-controller-json-api` (RFC § 9).

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/action_controller/`:

- `serialization.rb` (56 lines)

`vendor/active_model_serializers/v0.10.16/test/action_controller/`:

- `serialization_test.rb` (398 lines, 19 tests)
- `explicit_serializer_test.rb` (114 lines, 5 tests)

## Acceptance criteria

- [ ] Trails-only: with an async `currentUser` that answers `null`, an attribute with `if: (s) => s.scope` is left out.
- [ ] Trails-only: `render({ json: Post.all() })` loads the relation and serializes each record.
- [ ] `render({ json: { posts: new SerializableResource(posts) } })` raises, and awaiting its `serializableHash()` works. The README shows both.
- [ ] Adding the package does not change `actionMethods()` of any controller.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
