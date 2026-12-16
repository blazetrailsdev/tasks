---
title: "rails-8-1-4-1-actioncontroller-structured-event-subscriber"
status: in-progress
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps:
  - rails-8-1-4-1-activesupport-notifications-and-execution
deps-rfc: []
est-loc: null
priority: null
pr: trails#11487
claim: "2026-12-15T23:21:24Z"
assignee: "http-cache-last-modified-is-a-time"
blocked-by: null
closed-reason: null
---

## Context

Rails v8.1.4.1 adds `ActionController::StructuredEventSubscriber`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/structured_event_subscriber.rb`),
required from `action_controller/base.rb:7`. It subclasses
`ActiveSupport::StructuredEventSubscriber`, whose port belongs to
`rails-8-1-4-1-activesupport-notifications-and-execution`. trails has no
`packages/actionpack/lib/action-controller/structured-event-subscriber.ts`.

Its test file `vendor/rails/v8.1.4.1/actionpack/test/controller/structured_event_subscriber_test.rb`
adds ten tests with no TS twin (surfaced by `rails-8-1-4-1-actioncontroller`):

- `StructuredEventSubscriberTest > start processing`
- `StructuredEventSubscriberTest > start processing as json`
- `StructuredEventSubscriberTest > start processing with parameters`
- `StructuredEventSubscriberTest > process action`
- `StructuredEventSubscriberTest > redirect`
- `StructuredEventSubscriberTest > send data`
- `StructuredEventSubscriberTest > send file`
- `StructuredEventSubscriberTest > unpermitted parameters`
- `StructuredEventSubscriberTest > rescue from callback`
- `StructuredEventSubscriberTest > fragment cache`

The `rescue_from_callback.action_controller` event it consumes is already
instrumented (`Rescue::ClassMethods#handler_for_rescue`,
`packages/actionpack/lib/action-controller/metal/rescue.ts`).

## Acceptance criteria

- [ ] `structured-event-subscriber.ts` ports `structured_event_subscriber.rb` method for method, attached to `action_controller`, imported from `base.ts` as `base.rb:7` requires it.
- [ ] `packages/actionpack/test/action-controller/controller/structured-event-subscriber.test.ts` ports all ten tests with Rails' names.
