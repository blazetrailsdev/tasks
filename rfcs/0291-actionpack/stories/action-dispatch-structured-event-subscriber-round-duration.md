---
title: "action-dispatch-structured-event-subscriber-round-duration"
status: draft
updated: 2026-12-16
rfc: "0291-actionpack"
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
closed-reason: null
---

## Context

`packages/actionpack/lib/action-dispatch/structured-event-subscriber.ts` computes `durationMs` as `Math.round(x * 100) / 100`, where Rails uses `round(event.duration, 2)` (`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/structured_event_subscriber.rb:13`). The matching test, `packages/actionpack/test/action-dispatch/dispatch/structured-event-subscriber.test.ts:50`, asserts `typeof durationMs === "number"`, where Rails asserts `is_a?(Numeric)` (`vendor/rails/v8.1.4.1/actionpack/test/dispatch/structured_event_subscriber_test.rb:24`). ruby-compat `round` boxes an integral Float (`rbDbl2num`), so converging the lib alone would fail that `typeof` check intermittently, as it did in trails#11493.

## Acceptance criteria

- The lib uses ruby-compat `round(event.duration, 2)`.
- The test asserts `rbObjIsKindOf(durationMs, rbCNumeric)`.
