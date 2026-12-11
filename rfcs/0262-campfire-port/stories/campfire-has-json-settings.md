---
title: "Campfire: port has_json for Account settings, storing the default"
status: ready
updated: 2026-12-09
rfc: "0262-campfire-port"
cluster: null
packages: []
deps:
  - vendor-rails-main-for-has-json
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`examples/campfire/app/models/account.ts` shims upstream's `has_json :settings` (`vendor/campfire/v1.5.13/app/models/account.rb`, `vendor/campfire/v1.5.13/lib/rails_ext/` / the has_json gem) and does not store the declared default.

## Acceptance criteria

- `has_json` is ported at its gem path, with Rails' default-storage behaviour and its tests, and `Account` uses it in place of the shim.
