---
title: "system-tests-reset-their-session-through-one-call"
status: in-progress
updated: 2026-12-30
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12089
claim: "2026-12-30T20:50:22Z"
assignee: "assertion-default-messages-evaluate-on-the-passing-path"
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
now does the same: it closes the context, then polls `vite.pendingRequests` every 10ms, and
after 60 seconds raises Capybara's "Requests did not finish in 60 seconds" with their URIs.

About 25 system tests build a `SystemTestCase` inside a Vitest `describe` and end with
`await t._context?.close()` instead: `packages/lexxy/test/system/*`, `packages/turbo/test/**`,
`packages/devise-passwordless/test/application-system-test-case.ts`, `examples/chat/test` and
`examples/electron-writebook/test/system`.

Called as it is, `afterTeardown` raises `NameError` there: its check for missing assertions
looks up a method named after the test. Setting the assertion count first avoids that. Both
system tests in `packages/actiontext/test/system/` do it in `afterEach`, and are the pattern
to follow: `t.assertions = expect.getState().assertionCalls;`, then `await t.afterTeardown();`.

Rails' `after_teardown` body is that one call and `super`
(`setup_and_teardown.rb`, `after_teardown`). The port has the loop, the `if` and the `throw`
of Capybara's wait inline there, with no receipt. Moving the close and the wait into the one
reset call converges the body.

## Acceptance criteria

- [ ] `afterTeardown`'s body is the reset call, then `super` in `finally`, with no arm Rails lacks.
- [ ] Every system test resets its session through one call that closes the context and waits
      for the pending requests; none calls `_context.close()` itself.
