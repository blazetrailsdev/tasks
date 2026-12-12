---
title: "devise-passwords-and-custom-registrations-controller-tests"
status: in-progress
updated: 2026-12-12
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps:
  - devise-test-helpers
deps-rfc: []
est-loc: null
priority: null
pr: trails#11375
claim: "2026-12-12T11:17:49Z"
assignee: "devise-integration-authenticatable-remaining-tests"
blocked-by: null
closed-reason: null
---

## Context

trails#<this PR> ported `Devise::RegistrationsController`, `PasswordsController`,
`ConfirmationsController` and `UnlocksController`
(`packages/devise/lib/app/controllers/devise/*-controller.ts`, from
`vendor/devise/v5.0.4/app/controllers/devise/*_controller.rb`). Their Rails tests,
`vendor/devise/v5.0.4/test/controllers/passwords_controller_test.rb` (3 tests) and
`custom_registrations_controller_test.rb` (5 tests), drive the controller through
`Devise::ControllerTestCase` + `Devise::Test::ControllerHelpers`
(`vendor/devise/v5.0.4/lib/devise/test/controller_helpers.rb`), which is unported
(story `devise-test-helpers`). The custom test also needs the test app's
`Custom::RegistrationsController`
(`vendor/devise/v5.0.4/test/rails_app/app/controllers/custom/registrations_controller.rb`)
and its `devise_for :user, only: [:registrations], controllers: { registrations: "custom/registrations" }, as: :custom, path: :custom`
route (`test/rails_app/config/routes.rb:47`).

## Acceptance criteria

- `test/controllers/passwords-controller.test.ts` and
  `test/controllers/custom-registrations-controller.test.ts` port the two Rails files
  with Rails test names, and pass.
- `test/trails-app/app/controllers/custom/registrations-controller.ts` mirrors the
  Ruby controller; `config/routes.ts` gains the custom route.
