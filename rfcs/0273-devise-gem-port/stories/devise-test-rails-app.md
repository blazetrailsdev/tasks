---
title: "devise: mirror test/rails_app, test_helper and test/support"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-tests
packages: ["devise"]
deps: [devise-module-config-and-orm]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11287
claim: "2026-12-09T04:08:02Z"
assignee: "devise-model-module-initialize-bodies"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 5. `vendor/devise/v5.0.4/test/rails_app/` (ActiveRecord models `User`, `Admin`,
`UserOnMainApp`, `UserOnEngine`, …; `lib/shared_user*.rb`; controllers;
`config/routes.rb` 130; `config/initializers/devise.rb` 199;
`db/schema.rb` + migration), `test/test_helper.rb`, `test/test_models.rb`,
`test/support/{assertions,helpers,integration}.rb`. Webrat support
(`test/support/webrat/`) maps onto rack-test. Skip `app/mongoid/**`.

## Acceptance criteria

- Fixture app mirrored file for file under `packages/devise/test/rails_app/`
  with its own schema; boots in a vitest setup file.
- Pieces that need not-yet-ported devise code (routes, controllers) are added
  by the story that ports that code; this story lands what loads today.
