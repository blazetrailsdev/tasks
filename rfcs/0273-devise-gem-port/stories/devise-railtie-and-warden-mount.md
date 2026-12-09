---
title: "devise: port Devise::Engine (lib/devise/rails.rb) and mount Warden::Manager"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-core
packages: ["devise", "trailties"]
deps: [devise-strategies-and-hooks, mount-warden-manager-in-trails-middleware]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11292
claim: "2026-12-09T13:41:28Z"
assignee: "devise-routes"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2. `vendor/devise/v5.0.4/lib/devise/rails.rb` (57): `Devise::Engine` with
`config.app_middleware.use Warden::Manager`, `devise.url_helpers`,
`devise.secret_key`, `devise.deprecations` initializers, and the
`ActiveSupport.on_load(:action_controller)` includes.

## Acceptance criteria

- Engine ported onto trailties' `Engine`; a booted app has
  `env["warden"]` on every request.
- `test/integration/mounted_engine_test.rb` passes once routes land (or is
  moved to `devise-routes-test`).
- The three `devise_test.rb` tests parked in
  `packages/devise/test/devise.test.ts` under
  `// BLOCKED: devise-railtie-and-warden-mount` ("stores warden
  configuration", "warden manager user configuration through a block" and
  "warden manager user configuration through multiple blocks",
  `test/devise_test.rb`) are un-skipped and pass.
