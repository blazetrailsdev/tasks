---
title: "Boot with Trails, and the jsonapi MIME type"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: controllers
packages: ["active-model-serializers"]
deps: ["ams-controller-json-api"]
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

Installing the package includes `Serialization` in every controller, takes the cache store, the
logger and `perform_caching` from the app, and gives links the app's route helpers. Loading
`register_jsonapi_renderer` adds `render jsonapi:` and a parser for `application/vnd.api+json`.

- `serializers_cache` is cleared on each code reload (`to_prepare`), so an edited serializer is used
  without a restart.
- `ActionController::API` gets the module as well as `Base`.
- Loading `register_jsonapi_renderer` changes global state, as a `require` does in Ruby. It is its
  own entry point, not part of the package's index.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/`:

- `railtie.rb` (46 lines)
- `register_jsonapi_renderer.rb` (42 lines)

`vendor/active_model_serializers/v0.10.16/test/active_model_serializers/`:

- `railtie_test_isolated.rb` (57 lines, 7 tests)
- `register_jsonapi_renderer_test_isolated.rb` (139 lines, 6 tests)

`vendor/active_model_serializers/v0.10.16/test/support/`:

- `isolated_unit.rb` (40 lines)
- `rails_app.rb` (28 lines)

## Acceptance criteria

- [ ] In a generated app with the package installed, `render({ json: post })` uses `app/serializers/post-serializer.ts`, and an edit to it shows on the next request.
- [ ] The tests that start an app run in a child process or restore every global they change.
- [ ] Every test above is ported under its upstream name and passes, less those RFC § 9 sends to a later story.
