---
title: "autorun's per-test executor runs with run/complete, as Executor::TestHelper#perform does"
status: draft
updated: 2026-12-15
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`ActiveSupport::Executor::TestHelper#run` is `Rails.application.executor.perform { super }`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/executor/test_helper.rb:4-6`), and
`ExecutionWrapper.perform` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/execution_wrapper.rb:100-108`)
calls `run` / `complete`, never `run!`, so a test's execution is never registered as active.

trails' `packages/activesupport/lib/testing/autorun.ts` (beforeEach, ~line 198) starts it with
`executor.runBang()` and completes it in afterEach only while `executor.active()`. Consequences:
`active?` is true inside a test (Rails: false), an inner `wrap` skips its hooks, and the executor
middleware's `run!(reset: true)` (`execution_wrapper.rb:66-69`) completes the test's execution
mid-request.

Switching to `new executor()` + `run()` / `complete()` (tried on trails#11448) made jobs run
under a test hang: `packages/actionmailbox/test/unit/mailbox/routing.test.ts` "delayed routing"
and the ActiveStorage attachment / many-attached "later" tests time out, because the job's
`executor.wrap` now runs `run!` / `complete!` with its own hooks inside the test.

## Acceptance criteria

- autorun starts the per-test execution with `run()` and ends it with `complete()`, as `perform` does;
  the `active()` guard and the `active()` member on the `executor` type in `namespaces.ts` are removed.
- `test/testing/autorun.trails.test.ts` "runs before_setup first, both inside the executor" expects
  `active=false` (name unchanged).
- The job-running tests that timed out (actionmailbox routing, activestorage attachment / many-attached)
  pass, by fixing what a nested `wrap` inside a test deadlocks on, not by re-registering the test execution.
