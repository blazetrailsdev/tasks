---
title: "solid-queue-recurring-task-args-aj-symbol-keys-double-serialized"
status: closed
updated: 2026-12-08
rfc: "0061-ci-failures"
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
closed-reason: "FALSIFIED: duplicate of solid-queue-recurring-schedule-serializes-symbol-keys"
---

## Context

The Puma plugin dummy's recurring task `periodic_store_result` passes `args: [42, { status: "custom_status" }]` (`vendor/solid_queue/v1.7.2/test/dummy/config/recurring.yml`). In trails its enqueue logs `ActiveJob::SerializationError: Can't serialize a Hash with reserved key "_aj_symbol_keys"`. That shows up in `packages/solid-queue/test/integration/puma/plugin-*.test.ts` now that trails#11258 runs the scheduler as Rails does. The recurring task's arguments appear to be serialized twice, or the deserialized YAML hash already carries `_aj_symbol_keys`.

## Acceptance criteria

- Trace the double serialization through `RecurringTask#enqueue` and its arguments, and fix it so the scheduler enqueues `StoreResultJob(42, status: "custom_status")` without raising.
