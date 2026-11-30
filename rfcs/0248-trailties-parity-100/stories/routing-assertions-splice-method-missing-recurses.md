---
title: "RoutingAssertions method_missing trap recurses on _controller"
status: draft
updated: 2026-11-30
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Constructing an `ActionView::TestCase` or `ActionDispatch::IntegrationTest` inside an Isolation app overflows the stack in `spliceMethodMissing`'s `get` trap (`packages/actionpack/lib/action-dispatch/testing/assertions/routing.ts:291-306`): the miss on `@_controller` re-enters `receiver.controller`. Rails' `RoutingAssertions#method_missing` (`vendor/rails/v8.0.5.2/actionpack/lib/action_dispatch/testing/assertions/routing.rb`) forwards only when `@controller&.respond_to?(method)`, reading the ivar, never the reader.

Blocks `application/action_view_test_integration_case_test.rb:33` "can use url helpers" and `application/integration_test_case_test.rb` "app method of integration tests returns test_app by default".

## Acceptance criteria

- [ ] The trap reads the `_controller` ivar mirror directly and does not recurse; converged to Rails' `method_missing` guard.
- [ ] Both Rails tests above are ported and pass.
