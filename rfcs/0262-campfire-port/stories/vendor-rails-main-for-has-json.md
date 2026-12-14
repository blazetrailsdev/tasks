---
title: "vendor-rails-main-for-has-json"
status: in-progress
updated: 2026-12-14
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11441
claim: "2026-12-14T18:56:04Z"
assignee: "electron-writebook-serves-assets-through-vite"
blocked-by: null
closed-reason: null
---

## Context

`vendor/campfire/v1.5.13/app/models/account.rb` calls `has_json :settings, restrict_room_creation_to_administrators: false`. campfire's Gemfile pins Rails to `main` (`vendor/campfire/v1.5.13/Gemfile:6`, `Gemfile.lock` revision `8b06b0eb98315cbbd6d7f526112cd8d909ff787c`), and `has_json` is a Rails-main ActiveRecord API: no `def has_json` exists under `vendor/rails/v8.1.4.1/`, the only vendored Rails tree. `campfire-has-json-settings` cannot port it at its Rails path, with its tests, until that source is vendored.

## Acceptance criteria

- The Rails source defining `has_json` (and its tests) is vendored at the revision campfire's `Gemfile.lock` names, or at the first Rails release that ships it, per `vendor/README.md`.
- `campfire-has-json-settings` cites the vendored `file:line`.
