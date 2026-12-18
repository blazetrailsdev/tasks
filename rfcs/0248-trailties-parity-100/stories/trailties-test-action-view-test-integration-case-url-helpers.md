---
title: "trailties: port action_view_test_integration_case_test.rb 'can use url helpers'"
status: in-progress
updated: 2026-12-18
rfc: "0248-trailties-parity-100"
cluster: test-ports
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11555
claim: "2026-12-18T17:51:24Z"
assignee: "actionpack-loads-actionview-only-at-call-time"
blocked-by: null
closed-reason: null
---

## Context

`vendor/rails/v8.1.4.1/railties/test/application/action_view_test_integration_case_test.rb` "can use url helpers" is
still Miss, and the file is ✗. `trailties-test-application-singletons-rest` (closed as superseded) recorded the
blocker: an `ActionView::TestCase` built under the Isolation harness overflowed the stack in `spliceMethodMissing`'s
`get` trap. `routing-assertions-splice-method-missing-recurses` has since landed, so the port should now go through.

## Acceptance criteria

- [ ] The test is ported under its Rails name into `packages/trailties/test/application/action-view-test-integration-case.test.ts` and passes.
