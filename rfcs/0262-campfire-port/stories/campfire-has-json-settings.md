---
title: "Campfire: port has_json for Account settings, storing the default"
status: blocked
updated: 2026-12-11
rfc: "0262-campfire-port"
cluster: null
packages: []
deps:
  - vendor-rails-main-for-has-json
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: "2026-12-11T13:12:32Z"
assignee: "action-text-content-load-hook-fires-at-first-reference"
blocked-by: "waits on vendor-rails-main-for-has-json: has_json is Rails main API, not in vendor/rails/v8.1.4.1"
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
