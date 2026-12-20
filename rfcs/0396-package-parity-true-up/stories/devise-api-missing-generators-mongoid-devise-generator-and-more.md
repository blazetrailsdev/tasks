---
title: "devise: add 18 missing API members across 3 files"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: devise-api
packages:
  - "devise"
deps: []
deps-rfc: []
est-loc: 360
priority: null
pr: trails#11610
claim: "2026-12-20T02:39:10Z"
assignee: "devise-api-missing-generators-mongoid-devise-generator-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package devise --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `generators/mongoid/devise_generator.rb → generators/mongoid/devise-generator.ts`
  - generate_model → generateModel
  - inject_field_types → injectFieldTypes
  - inject_devise_content → injectDeviseContent
  - migration_data → migrationData
- `omniauth/config.rb → omniauth/config.ts`
  - initialize → constructor
  - strategy → strategy
  - strategy= → setStrategy
  - args → args
  - options → options
  - provider → provider
  - strategy_name → strategyName
  - strategy_class → strategyClass
  - find_strategy → findStrategy
  - autoload_strategy → autoloadStrategy
- `Inheritance mismatches`
  - trails/routes.ts:RouteSet: ruby<(none)> ts<class missing>
  - strategies/base.ts:Base: ruby<Base> ts<StrategiesBase>
  - app/controllers/devise-controller.ts:DeviseController: ruby<Devise> ts<ParentController>
  - app/mailers/devise/mailer.ts:Mailer: ruby<Devise> ts<ParentMailer>

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package devise --missing` no longer lists any of them.
