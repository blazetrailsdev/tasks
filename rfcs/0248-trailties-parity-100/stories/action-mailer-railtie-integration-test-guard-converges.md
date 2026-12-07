---
title: "ActionMailer railtie: drop the IntegrationTest guard so the integration-test hook always sees TestHelper"
status: draft
updated: 2026-12-07
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/lib/trailties/action-mailer.ts` (initializer `action_mailer.base`) loads `action_mailer/test_helper` and `action_mailer/test_case` only `if (ActionDispatch.IntegrationTest !== undefined)` at initializer time. It then registers the `action_dispatch_integration_test` hook that includes `ActionMailer.TestHelper` and `ActionMailer.TestCase.ClearTestDeliveries`.

Rails has no such guard. `vendor/rails/v8.0.5.2/actionmailer/lib/action_mailer/railtie.rb:65-68` names both constants inside `on_load(:action_dispatch_integration_test)`, and autoload resolves them whenever the hook fires. In trails, a process that loads `@blazetrails/actionpack/testing` after boot without going through `trailties/test-help` fires the hook with `ActionMailer.TestHelper` undefined, and `include` raises "Cannot convert undefined or null to object". trails#11220 hit this in the generated plugin `test_helper` and worked around it by reordering the template's imports.

## Acceptance criteria

- [ ] The `ActionDispatch.IntegrationTest !== undefined` guard is removed. The two `loadPath` loads run unconditionally in the initializer, or wherever else guarantees the constants are seated before the hook can fire.
- [ ] A test boots an app and only afterwards imports `@blazetrails/actionpack/testing` without `test-help`. It asserts that `IntegrationTest` includes `ActionMailer.TestHelper`.
