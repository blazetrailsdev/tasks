---
title: "process-action-payload-runtime-keys-are-camelcase"
status: closed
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
closed-reason: "FALSIFIED: the snake_case runtime keys are the notification payload's own (action_controller/structured_event_subscriber.rb:110-112), deliberately converged in trails#7509; reviewed on trails#11487."
---

## Context

The `process_action.action_controller` notification payload carries four
runtime keys in Ruby snake_case, where root CLAUDE.md § "Casing is translated,
never mirrored" wants camelCase keys:

- `payload.view_runtime`: `packages/actionpack/lib/action-controller/metal/instrumentation.ts:145`
  (Rails `action_controller/metal/instrumentation.rb`, `append_info_to_payload`),
  read back by `logProcessAction` in the same file.
- `payload["db_runtime"]`, `payload["queries_count"]`,
  `payload["cached_queries_count"]`:
  `packages/activerecord/lib/trailties/controller-runtime.ts:77-79`
  (Rails `active_record/railties/controller_runtime.rb`, `append_info_to_payload`).

`ActionController::StructuredEventSubscriber#additions_for`
(`packages/actionpack/lib/action-controller/structured-event-subscriber.ts`,
`_additionsFor`; Rails `action_controller/structured_event_subscriber.rb:110-112`)
copies those four keys into `action_controller.request_completed`. That event
therefore mixes `view_runtime` / `db_runtime` / `queries_count` /
`cached_queries_count` with the camelCase `durationMs` / `gcTimeMs`. Raised in
review of trails#11487.

## Acceptance criteria

- [ ] The payload keys are `viewRuntime`, `dbRuntime`, `queriesCount` and
      `cachedQueriesCount` at every writer and reader: `appendInfoToPayload` in
      both packages, `logProcessAction`, the ActiveRecord log subscriber's
      `process_action` reader, and `_additionsFor`'s key list.
- [ ] Each test that asserts on those payload keys or on the
      `request_completed` event is updated to the camelCase keys.
- [ ] `grep -rn "view_runtime\|db_runtime\|queries_count" packages/*/lib`
      finds no payload key.
