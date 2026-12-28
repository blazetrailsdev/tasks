---
title: "mountable-engine-system-test-calls-unincluded-url-helpers"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11991
claim: "2026-12-28T19:18:00Z"
assignee: "mountable-engine-system-test-calls-unincluded-url-helpers"
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/lib/generators/test-unit/scaffold/templates/system_test.ts.tt` ports
`vendor/rails/v8.1.4.1/railties/lib/rails/generators/test_unit/scaffold/templates/system_test.rb.tt`.
With `--system-tests=true` in a mountable engine it calls the engine's helper
(`t.productLinesUrl()`) but, as in Rails, never includes the engine's `url_helpers`; the functional
test template does (`functional_test.rb.tt`). `SystemTestCase#urlHelpers`
(`packages/actionpack/lib/action-dispatch/system-test-case.ts`) reads only the test app's routes and
mounted helpers, so by reading the code the call should raise `NoMethodError`. Since trails#11740
types an engine's helpers only where they are reachable, `bin/trails build` also reports it.
Neither result has been run against Rails 8.1.4.1.

## Acceptance criteria

- What Rails 8.1.4.1 does with the system test it generates in a mountable engine is established by
  running it, and trails' generated test matches that at run time.
- The outcome of `bin/trails build` on that generated test is covered by a test.
