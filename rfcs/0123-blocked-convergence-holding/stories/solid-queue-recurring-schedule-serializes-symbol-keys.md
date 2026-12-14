---
title: "solid-queue-recurring-schedule-serializes-symbol-keys"
status: blocked
updated: 2026-11-30
rfc: "0123-blocked-convergence-holding"
cluster: null
packages:
  - "solid-queue"
deps:
  - recurring-task-arguments-load-deserializes
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-11-30T01:58:35Z"
assignee: "cluster-restart-reboots-like-puma-exec"
blocked-by: "waits on recurring-task-arguments-load-deserializes: Serialized's Mutable cast round-trips arguments through Arguments.load, which cannot deserialize until the owner rules on a sync/async ActiveJob::Arguments.deserialize shape"
closed-reason: null
---

## Context

In a forked Solid Queue supervisor booted from the test dummy app
(`packages/solid-queue/test/support/dummy/config/recurring.yml`), every
scheduler thread dies with
`ActiveJob::SerializationError: Can't serialize a Hash with reserved key "_aj_symbol_keys"`
while enqueueing a recurring task. Seen running
`packages/solid-queue/test/integration/puma/` without `SOLID_QUEUE_SKIP_RECURRING`.
Rails' Puma plugin tests (`vendor/solid_queue/v1.7.2/test/integration/puma/plugin_testing.rb:31`)
wait for 5 registered processes, scheduler included.

## Acceptance criteria

- [ ] Recurring task arguments round-trip through the fork, and the scheduler enqueues without raising.
- [ ] `packages/solid-queue/test/support/plugin-testing.ts` drops `SOLID_QUEUE_SKIP_RECURRING` and waits for 5 processes as Rails does.
