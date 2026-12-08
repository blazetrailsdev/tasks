---
title: "Port InertiaRails::Controller, helper, flash and XSRF policy"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-core
packages: ["inertia", "actionpack"]
deps: ["inertia-renderer"]
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Design §2. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/controller.rb`, `helper.rb`, `flash_extension.rb`, `xsrf_cookie_refresh_policy.rb`, `extensions/request.rb`, `extensions/debug_exceptions.rb`. `extensions/better_errors.rb` is receipted PERMANENT (§8). The class-level `inertia_share` chain uses own-property memo guards.

## Acceptance criteria

- `inertiaShare`, `inertiaConfig`, `useInertiaInstanceProps` and the 409 external-redirect behavior work in the dummy app.
- Validation errors shared through the session reach the next page's `errors` prop.
