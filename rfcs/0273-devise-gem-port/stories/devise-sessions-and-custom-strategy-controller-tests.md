---
title: "devise-sessions-and-custom-strategy-controller-tests"
status: in-progress
updated: 2026-12-12
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps:
  - devise-test-helpers
  - devise-controller-base-and-sessions
deps-rfc: []
est-loc: null
priority: null
pr: trails#11377
claim: "2026-12-12T13:36:46Z"
assignee: "devise-integration-lockable-and-rememberable-tests"
blocked-by: null
closed-reason: null
---

## Context

`DeviseController` and `Devise::SessionsController` landed with
`packages/devise/lib/app/controllers/devise-controller.ts` and
`lib/app/controllers/devise/sessions-controller.ts`, tested by
`test/controllers/internal-helpers.test.ts` and
`inherited-controller-i18n-messages.test.ts`. The other two test files the
story named both `include Devise::Test::ControllerHelpers`, which is not ported
(`devise-test-helpers`):

- `vendor/devise/v5.0.4/test/controllers/sessions_controller_test.rb` (8 tests;
  `post :create` / `delete :destroy` through the warden test proxy,
  `assert_template "users/sessions/new"` under `scoped_views`).
- `vendor/devise/v5.0.4/test/controllers/custom_strategy_test.rb` (2 tests;
  `Warden::Strategies.add(:custom_strategy, ...)` and `custom!`).

The test app now has `test/trails-app/app/controllers/application-controller.ts`
and `application-with-fake-engine.ts` (Devise.parentController), loaded from
`test/test-helper.ts`.

## Acceptance criteria

- `test/controllers/sessions-controller.test.ts` and
  `test/controllers/custom-strategy.test.ts` port every Rails test under its
  Rails name, through `Devise::Test::ControllerHelpers`.
- Any behaviour they expose in `SessionsController` (respond_with with the
  Devise responder, `respondToOnDestroy`'s status) is converged in the
  controller, not in the test.
