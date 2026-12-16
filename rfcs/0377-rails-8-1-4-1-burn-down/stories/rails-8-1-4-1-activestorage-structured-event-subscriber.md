---
title: "rails-8-1-4-1-activestorage-structured-event-subscriber"
status: closed
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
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
closed-reason: "FALSIFIED: ported in trails#11486 as part of the burn-down story."
---

## Context

Rails 8.1 added `ActiveStorage::StructuredEventSubscriber`
(`vendor/rails/v8.1.4.1/activestorage/lib/active_storage/structured_event_subscriber.rb:1-79`), which emits
`Rails.event` structured events for `service_upload`, `service_download`, `service_streaming_download`,
`preview`, `service_delete`, `service_delete_prefixed`, and the debug-only `service_exist`, `service_url`,
`service_mirror`, and is attached with `attach_to :active_storage`. `service.rb` requires it
(`vendor/rails/v8.1.4.1/activestorage/lib/active_storage/service.rb:3`). It was not ported in
rails-8-1-4-1-activestorage (no sibling package has ported a structured event subscriber yet; see
rails-8-1-4-1-activejob-structured-event-subscriber and rails-8-1-4-1-actioncontroller-structured-event-subscriber).
It depends on `ActiveSupport::StructuredEventSubscriber` (`packages/activesupport/lib/structured-event-subscriber.ts`).

Unported tests: all 9 in `vendor/rails/v8.1.4.1/activestorage/test/structured_event_subscriber_test.rb`
(`service_upload`, `service_download`, `service_streaming_download`, `preview`, `service_delete`,
`service_delete_prefixed`, `service_exist`, `service_url`, `service_mirror`).

## Acceptance criteria

- `structured_event_subscriber.rb` ported at `packages/activestorage/lib/structured-event-subscriber.ts`, required from `service.ts` and attached to `active_storage` as Rails attaches it.
- `packages/activestorage/test/structured-event-subscriber.test.ts` ports every test with Rails names.
