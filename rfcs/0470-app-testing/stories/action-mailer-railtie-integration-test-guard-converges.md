---
title: "ActionMailer railtie: drop the IntegrationTest guard so the integration-test hook always sees TestHelper"
status: in-progress
updated: 2026-12-30
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12070
claim: "2026-12-30T15:42:43Z"
assignee: "action-mailer-integration-test-hook-loads-test-helper"
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/lib/trailties/action-mailer.ts` (initializer `action_mailer.base`) loads `action_mailer/test_helper` and `action_mailer/test_case` only `if (ActionDispatch.IntegrationTest !== undefined)` at initializer time. It then registers the `action_dispatch_integration_test` hook that includes `ActionMailer.TestHelper` and `ActionMailer.TestCase.ClearTestDeliveries`.

Rails has no such guard. `vendor/rails/v8.0.5.2/actionmailer/lib/action_mailer/railtie.rb:65-68` names both constants inside `on_load(:action_dispatch_integration_test)`, and autoload resolves them whenever the hook fires. In trails, a process that loads `@blazetrails/actionpack/testing` after boot without going through `trailties/test-help` fires the hook with `ActionMailer.TestHelper` undefined, and `include` raises "Cannot convert undefined or null to object". trails#11220 hit this in the generated plugin `test_helper` and worked around it by reordering the template's imports.

The guard also costs fixtures, reproduced on trails#11401. When `@blazetrails/actionpack/testing` is imported before `config/environment` (as `packages/devise/test/test-helper.ts` does), the initializer loads `action_mailer/test_case` before `packages/trailties/lib/test-help.ts` includes `TestFixtures` into `ActiveSupport::TestCase`. If an engine has already included a class module with a `before_setup` (turbo includes `ActionCable::TestHelper`), `ActionMailer::TestCase`'s `super` is seated on that module and its tests load no fixtures. Loading `test_case` unconditionally in the initializer would spread this to every app. `IntegrationTest` loses its fixtures in the same order, which is the permanent limit in `CLAUDE.md`, "A module's `initialize` is inlined into the constructor" (RFC 0266 question 3).

## Acceptance criteria

- [ ] The `ActionDispatch.IntegrationTest !== undefined` guard is removed. `ActionMailer.TestHelper` and `ClearTestDeliveries` are seated before the hook can fire, without evaluating `ActionMailer::TestCase` before `test_help` includes `TestFixtures`.
- [ ] A test boots an app and only afterwards imports `@blazetrails/actionpack/testing` without `test-help`. It asserts that `IntegrationTest` includes `ActionMailer.TestHelper`.
- [ ] With `@blazetrails/actionpack/testing` imported before `config/environment` and a class module with `beforeSetup` already included into `ActiveSupport::TestCase`, an `ActionMailer::TestCase` subclass loads its fixtures.
