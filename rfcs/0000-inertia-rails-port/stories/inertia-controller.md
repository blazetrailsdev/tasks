---
title: "Port InertiaRails::Controller, helper, flash and XSRF policy"
status: draft
updated: 2026-12-08
rfc: "0000-inertia-rails-port"
cluster: in-core
packages: ["inertia", "actionpack"]
deps: ["inertia-vendor-and-package"]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Design §2. `vendor/inertia_rails/v3.24.0/lib/inertia_rails/controller.rb` (except `inertia_meta`, owned by `inertia-meta-tags`), `helper.rb`, `flash_extension.rb`, `xsrf_cookie_refresh_policy.rb`, `extensions/request.rb`, `extensions/debug_exceptions.rb`, and the engine's `action_controller`, `flash_extension`, `request` and `debug_exceptions` initializers. The class-level `inertia_share` chain uses own-property memo guards. Specs are owned by `inertia-sharing-test` and the request-spec stories.

## Acceptance criteria

- `inertiaShare`, `inertiaConfig`, `useInertiaInstanceProps`, `inertiaSharedData` and `inertiaCollectFlashData` exist on `ActionController::Base` once the engine boots.
- `pnpm parity:api` shows no missing methods for these files, except `inertia_meta`.
