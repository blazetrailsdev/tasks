---
title: "rails-8-1-4-1-actionview-structured-event-subscriber"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11533
claim: "2026-12-17T11:51:09Z"
assignee: "generated-authentication-tests-pass-in-a-generated-app"
blocked-by: null
closed-reason: null
---

## Context

Rails v8.1.4.1 adds `ActionView::StructuredEventSubscriber`
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/structured_event_subscriber.rb`),
a subclass of `ActiveSupport::StructuredEventSubscriber`
(`packages/activesupport/lib/structured-event-subscriber.ts`). trails has no
`packages/actionview/lib/structured-event-subscriber.ts`.

Its test file `vendor/rails/v8.1.4.1/actionview/test/template/structured_event_subscriber_test.rb`
adds 18 tests with no TS twin (surfaced by `rails-8-1-4-1-actionview-helpers`,
which ported the helper/handler drift only):

- render template / with layout / file template / text template / inline template
- render partial with implicit path / cache is missed / cache is hit / as layout / with layout
- render uncached outer partial with inner cached partial wont mix cache hits or misses
- render cached outer partial with cached inner partial
- render partial with cache hit and missed
- render collection template / with layout / with implicit path / without path / with cached set

## Acceptance criteria

- [ ] `ActionView::StructuredEventSubscriber` ported at `packages/actionview/lib/structured-event-subscriber.ts`, mirroring the Rails file method for method.
- [ ] `packages/actionview/test/template/structured-event-subscriber.test.ts` ports all 18 tests by Rails name.
- [ ] No `rails.tests.json` row remains for this test file.
