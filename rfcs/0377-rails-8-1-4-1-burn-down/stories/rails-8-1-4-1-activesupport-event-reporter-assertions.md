---
title: "Port ActiveSupport::Testing::EventReporterAssertions"
status: in-progress
updated: 2026-12-15
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: burn-down
packages: ["activesupport"]
deps: ["rails-8-1-4-1-activesupport-notifications-and-execution"]
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11455
claim: "2026-12-15T03:48:48Z"
assignee: "rails-8-1-4-1-activesupport-event-reporter-assertions"
blocked-by: null
closed-reason: null
---

## Context

Split out of `rails-8-1-4-1-activesupport-other`: `ActiveSupport::Testing::EventReporterAssertions`
subscribes a collector to `ActiveSupport.event_reporter`, and `ActiveSupport::EventReporter`
is ported by `rails-8-1-4-1-activesupport-notifications-and-execution`, so it cannot run before that story lands.

Port:

- `vendor/rails/v8.1.4.1/activesupport/lib/active_support/testing/event_reporter_assertions.rb:1-227`
  (`EventCollector`, its `Event`, `assert_no_event_reported`, `assert_event_reported`,
  `assert_events_reported`, `with_debug_event_reporting`) to
  `packages/activesupport/lib/testing/event-reporter-assertions.ts`, shaped like
  `packages/activesupport/lib/testing/error-reporter-assertions.ts`.
- The include in `vendor/rails/v8.1.4.1/activesupport/lib/active_support/test_case.rb:208`
  in `packages/activesupport/lib/test-case.ts`, between `ErrorReporterAssertions` and
  `NotificationAssertions`.
- The 21 tests of `vendor/rails/v8.1.4.1/activesupport/test/testing/event_reporter_assertions_test.rb`
  to `packages/activesupport/test/testing/event-reporter-assertions.test.ts`.

If the notifications-and-execution story already ported the file, because its own tests call
`assert_event_reported`, close this one against that PR.

## Acceptance criteria

- [ ] `testing/event_reporter_assertions.rb` is ported and included into `TestCase` in Rails' order.
- [ ] All 21 tests of `event_reporter_assertions_test.rb` are ported and match in `pnpm parity:test`.
