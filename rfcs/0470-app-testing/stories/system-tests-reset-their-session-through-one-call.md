---
title: "system-tests-reset-their-session-through-one-call"
status: ready
updated: 2026-12-30
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A system test must wait for the server's pending requests before its fixtures are torn down,
or a request still running loses its pinned connection ("Cannot expire connection"). Rails
gets this from `Capybara.reset_sessions!` in `after_teardown`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/system_testing/test_helpers/setup_and_teardown.rb`),
whose `Session#reset!` calls `wait_for_pending_requests`. `afterTeardown`
(`packages/actionpack/lib/action-dispatch/system-testing/test-helpers/setup-and-teardown.ts`)
now does the same with `Promise.allSettled(vite.pendingRequests)`.

About 25 system tests build a `SystemTestCase` inside a Vitest `describe` and end with
`await t._context?.close()` instead: `packages/lexxy/test/system/*`, `packages/turbo/test/**`,
`packages/devise-passwordless/test/application-system-test-case.ts`,
`packages/actiontext/test/system/system-test-helper.system.test.ts`, `examples/chat/test` and
`examples/electron-writebook/test/system`. They cannot call `afterTeardown`: its fixture
teardown looks up a method named after the test and raises `NameError`. Only
`rich-text-editor.system.test.ts` waits by hand, since it was the one seen to fail.

## Acceptance criteria

- [ ] Every system test resets its session through one call that closes the context and waits
      for the pending requests; none calls `_context.close()` itself.
