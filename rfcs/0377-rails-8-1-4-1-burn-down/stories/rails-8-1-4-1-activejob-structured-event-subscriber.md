---
title: "rails-8-1-4-1-activejob-structured-event-subscriber"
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

Rails 8.1 added `ActiveJob::StructuredEventSubscriber`
(`vendor/rails/v8.1.4.1/activejob/lib/active_job/structured_event_subscriber.rb`), which emits
`Rails.event` structured events for enqueue / perform / retry / discard / continuation steps. It was not ported in
rails-8-1-4-1-activejob (LOC budget). It depends on `ActiveSupport::StructuredEventSubscriber`, covered by
rails-8-1-4-1-activesupport-notifications-and-execution, and its step events depend on
`ActiveJob::Continuation` (rails-8-1-4-1-activejob-continuation).

Unported tests: all 21 in `vendor/rails/v8.1.4.1/activejob/test/cases/structured_event_subscriber_test.rb`.

## Acceptance criteria

- `structured_event_subscriber.rb` ported at `packages/activejob/lib/structured-event-subscriber.ts` and attached as Rails attaches it.
- `packages/activejob/test/structured-event-subscriber.test.ts` ports every test with Rails names.
