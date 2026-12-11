---
title: "devise-engine-autoloads-app-controllers"
status: in-progress
updated: 2026-12-11
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11341
claim: "2026-12-11T01:02:31Z"
assignee: "devise-engine-autoloads-app-controllers"
blocked-by: null
closed-reason: null
---

## Context

`Devise::Engine` (`packages/devise/lib/trails.ts`, from `vendor/devise/v5.0.4/lib/devise/rails.rb`)
registers no `app/*` paths, so the engine's `lib/app/controllers` (`DeviseController` and the
`Devise::{Sessions,Registrations,Passwords,Confirmations,Unlocks}Controller` ports) is never on an
autoload path, and nothing in the package imports them. Rails' engine autoloads `app/controllers`
(`Rails::Engine::Configuration#paths`, `vendor/rails/v8.1.4.1/railties/lib/rails/engine/configuration.rb`),
so `devise_for`'s `devise/passwords` controller resolves by constant lookup. Compare
`packages/turbo/lib/engine.ts:95-106`, which registers the engine's `app/*` paths.

## Acceptance criteria

- In a booted app, `devise_for :users` routes dispatch to the engine's controllers without a test
  importing the controller files.
- The engine's `app/controllers` (and `app/helpers`, `app/mailers` once ported) resolve the way
  Rails' engine paths do, following turbo's precedent.
