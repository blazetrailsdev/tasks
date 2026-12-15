---
title: "Campfire: port has_json for Account settings, storing the default"
status: in-progress
updated: 2026-12-15
rfc: "0262-campfire-port"
cluster: null
packages: []
deps:
  - vendor-rails-main-for-has-json
deps-rfc: []
est-loc: 250
priority: 2
pr: trails#11458
claim: "2026-12-15T12:23:10Z"
assignee: "writebook-helpers-render-promises-for-block-tags"
blocked-by: null
closed-reason: null
---

## Context

`examples/campfire/app/models/account.ts` shims upstream's `has_json :settings` (`vendor/campfire/v1.5.13/app/models/account.rb`, `vendor/campfire/v1.5.13/lib/rails_ext/` / the has_json gem) and does not store the declared default.

There is no has_json gem: it is Active Model API on Rails main, vendored by trails#11441 at campfire's locked revision. Under `vendor/rails-main/8b06b0eb98315cbbd6d7f526112cd8d909ff787c/activemodel/`:

- `lib/active_model/schematized_json.rb:35` `has_json`, `:62` `has_delegated_json`, `:75-124` `DataAccessor`
- `lib/active_model/api.rb:71` includes it; `lib/active_model.rb:54` autoloads it
- tests: `test/cases/schematized_json_test.rb`

## Acceptance criteria

- `has_json` is ported at its Active Model path, with Rails' default-storage behaviour and its tests, and `Account` uses it in place of the shim.
