---
title: "recurring-task-arguments-load-deserializes"
status: blocked
updated: 2026-10-26
rfc: "0123-blocked-convergence-holding"
cluster: null
packages:
  - "solid-queue"
  - "activejob"
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-10-26T17:35:59Z"
assignee: "port-solid-queue-recurring-job"
blocked-by: "owner ruling pending on a sync/async shape for ActiveJob::Arguments.deserialize in a serialize coder load; deferred by owner 2026-10-26"
closed-reason: null
---

## Context

`SolidQueue::RecurringTask::Arguments.load`
(`vendor/solid_queue/v1.1.3/app/models/solid_queue/recurring_task/arguments.rb:7-9`) is the
`serialize :arguments, coder:` loader and calls `ActiveJob::Arguments.deserialize`. In trails
`Arguments.deserialize` is async (GlobalID `Locator.locate`), and a serialize coder's `load` is
synchronous, so `packages/solid-queue/src/recurring-task/arguments.ts` only JSON-loads and
`RecurringTask#argumentsWithKwargs` deserializes at enqueue time. A task loaded from the DB
therefore exposes the _serialized_ arguments (`_aj_symbol_keys` hashes) on `task.arguments`,
and saving such a record re-serializes reserved keys.

## Acceptance criteria

- `Arguments.load` calls `ActiveJob::Arguments.deserialize` as Rails does (a sync deserialize
  arm for non-GlobalID arguments, or an equivalent settled shape), and `argumentsWithKwargs`
  stops deserializing.
- The `@missingRailsCall deserialize` receipt is removed.
