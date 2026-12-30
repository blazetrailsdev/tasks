---
title: "action-mailer-integration-test-hook-loads-test-helper"
status: in-progress
updated: 2026-12-30
rfc: "0470-app-testing"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12070
claim: "2026-12-30T15:15:32Z"
assignee: "action-mailer-integration-test-hook-loads-test-helper"
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/lib/trailties/action-mailer.ts:134-145` (the `action_mailer.base`
initializer) loads `action_mailer/test_helper` and `action_mailer/test_case` only when
`ActionDispatch.IntegrationTest !== undefined`, then registers an
`action_dispatch_integration_test` load hook that includes `ActionMailer.TestHelper` and
`ActionMailer.TestCase.ClearTestDeliveries`. Rails' hook
(`vendor/rails/v8.1.4.1/actionmailer/lib/action_mailer/railtie.rb:65-68`) names
`ActionMailer::TestHelper` unguarded, and autoload resolves it whenever the hook fires.
In trails, an app that boots before `@blazetrails/actionpack/testing` is imported skips
the loads, and the hook later calls `include(IntegrationTest, undefined)`, which throws
in `rbModAppendFeatures`. devise's `test/test-helper.ts` (trails#11341) imports
`@blazetrails/actionpack/testing` before booting its test app to avoid it.

## Acceptance criteria

- The hook resolves `ActionMailer.TestHelper` / `TestCase.ClearTestDeliveries` when it
  runs, whatever the import order (an awaited load step before the include, as
  CLAUDE.md § "An adapter file is loaded by an awaited step" sanctions).
- devise's test helper drops its early `@blazetrails/actionpack/testing` import, and an
  integration test still boots.
