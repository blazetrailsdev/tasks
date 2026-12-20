---
title: "devise-inheritance-mismatches-strategies-base-and-parents"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11624
claim: "2026-12-20T14:31:46Z"
assignee: "connection-pool-fork-tracker-defined-under-guard"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package devise --inheritance` still reports four rows after the
missing-member true-up (story devise-api-missing-generators-mongoid-devise-generator-and-more):

- `packages/devise/lib/strategies/base.ts:8` extends `StrategiesBase` (the
  `@blazetrails/warden` index re-export alias); Ruby is
  `class Base < ::Warden::Strategies::Base` (`vendor/devise/v5.0.4/lib/devise/strategies/base.rb`).
  `@blazetrails/warden` has no subpath `exports`, so `Strategies.Base` cannot be imported yet.
- `packages/devise/lib/app/controllers/devise-controller.ts:27` extends a `ParentController`
  local; Ruby is `class DeviseController < Devise.parent_controller.constantize`
  (`vendor/devise/v5.0.4/app/controllers/devise_controller.rb:4`), which the comparer reads as `Devise`.
- `packages/devise/lib/app/mailers/devise/mailer.ts:15` same shape for
  `Devise.parent_mailer.constantize` (`vendor/devise/v5.0.4/app/mailers/devise/mailer.rb:4`).
- `packages/devise/lib/trails/routes.ts:104` ports the reopened
  `ActionDispatch::Routing::RouteSet` (`vendor/devise/v5.0.4/lib/devise/rails/routes.rb:28`)
  as a `prepend`, reported as `class missing`.

## Acceptance criteria

- Each row converges (superclass spelled as Rails), or the comparer is taught the
  `constantize` / reopened-class shapes so it stops reporting a faithful port.
- `pnpm parity:api --package devise --inheritance` lists none of the four.
