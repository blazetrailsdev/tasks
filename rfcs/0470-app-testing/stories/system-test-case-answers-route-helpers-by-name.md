---
title: "SystemTestCase answers route helpers by name (method_missing)"
status: in-progress
updated: 2026-12-30
rfc: "0470-app-testing"
cluster: null
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12077
claim: "2026-12-30T17:48:44Z"
assignee: "actionpack-testing-entry-leaves-actioncontroller-testcase-undefined"
blocked-by: null
closed-reason: null
---

## Context

`ActionDispatch::SystemTestCase#method_missing` / `#respond_to_missing?`
(`vendor/rails/v8.0.5.2/actionpack/lib/action_dispatch/system_test_case.rb:191-201`)
forward any route helper to `url_helpers`, so a Rails system test writes
`visit posts_path` / `edit_post_path(post)` directly on the test case.

trails ports both as named methods with no trap
(`packages/actionpack/lib/action-dispatch/system-test-case.ts`,
`methodMissing` / `respondToMissing`). So `t.postsPath()` is a `TypeError`,
and each package's `ApplicationSystemTestCase` hand-writes typed wrappers that
call `this.methodMissing("name", ...)`: actiontext's `newMessageUrl()`
(`packages/actiontext/test/application-system-test-case.ts`) and lexxy's
`postsUrl()` / `newPostPath()` / `editPostUrl()`
(`packages/lexxy/test/application-system-test-case.ts`, trails#11231).
docs/method-missing-definers.md treats a "named method, no trap" row with
dispatch-dependent Rails tests as a gap.

## Acceptance criteria

- A route helper is callable on a `SystemTestCase` instance by its camelCase
  name (`t.postsPath()`, `t.editPostUrl(post)`), answered through
  `respond_to_missing?`'s `url_helpers.respond_to?(name)` arm, following the
  Proxy or static-splice shape docs/method-missing-definers.md sets for an
  equivalent definer, and with the row there updated.
- actiontext's `newMessageUrl()` and lexxy's three wrappers are deleted, and
  their tests call the route helpers directly.
