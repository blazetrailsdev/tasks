---
title: "rails-8-1-4-1-activerecord-structured-event-subscriber"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11525
claim: "2026-12-17T04:31:38Z"
assignee: "activerecord-async-load-schema-cache-hit-test"
blocked-by: null
closed-reason: null
---

## Context

Split from `rails-8-1-4-1-activerecord-other-remainder` (RFC 0377).

Rails 8.1 adds `ActiveRecord::StructuredEventSubscriber`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/structured_event_subscriber.rb`)
and its 10 tests in
`vendor/rails/v8.1.4.1/activerecord/test/cases/structured_event_subscriber_test.rb`.
Neither exists in trails. Sibling subscribers for other packages are tracked by
`rails-8-1-4-1-*-structured-event-subscriber` stories in RFC 0377.

## Acceptance criteria

- [ ] `structured_event_subscriber.rb` ported to `packages/activerecord/lib/structured-event-subscriber.ts`.
- [ ] All 10 tests ported under their Rails names in `structured-event-subscriber.test.ts`.
