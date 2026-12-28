---
title: "association-async-load-target-uses-async-executor"
status: blocked
updated: 2026-10-08
rfc: "0296-activerecord"
cluster: null
packages:
  - "activerecord"
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: "2026-09-24T17:44:04Z"
assignee: "activesupport-time-with-zone-subnanosecond-fractions"
blocked-by: 'Re-triaged 2026-10-08. The old reason is stale: it waited on port-promise-complete-for-async-loaded-arms, which closed (ActiveRecord::Promise is not ported). Not shown to be permanent: review of trails#8685 found CLAUDE.md § "ActiveRecord::Promise is the native promise" does not cover it. Rails asserts the sql.active_record event is published when the reader is read inside `subscribed`, with payload[:async] == true (belongs_to_associations_test.rb:1851-1872). Needs an attempt at publishing the buffered event at the association reader without a lazy Promise#value, for example by not consuming the FutureResult until the reader reads it. Unblock by trying that; if it fails, record what was tried and ask the owner to ratify.'
closed-reason: null
---

## Context

Three tests are parked with `BLOCKED: association-async-load-target-uses-async-executor`:

- `async load belongs to`
  (`packages/activerecord/test/cases/associations/belongs-to-associations.test.ts:2396`)
- `async load has one` (`has-one-associations.test.ts:1297`)
- `async load has many` (`has-many-associations.test.ts:3927`)

Rails calls `association.async_load_target`, then `wait_for_async_query`, then subscribes to
`sql.active_record` around the reader. It asserts one event with `payload[:async] == true`: the load ran
on the async executor and its event is published when the reader first consumes the `FutureResult`.

Two parts have landed. `asyncLoadTarget` calls `_findTarget({ async: true })`
(`packages/activerecord/lib/associations/association.ts:245-252`), and the `waitForAsyncQuery` helper
exists (`packages/activerecord/test/cases/helper.ts`). It still awaits the result, so the event is
published before the reader is read. No decision or story is in the way; the next step is an attempt.

## Acceptance criteria

- The buffered `sql.active_record` event is published when the association reader is read, with
  `payload[:async] == true`, for example by not consuming the `FutureResult` until then.
- The parked tests call `waitForAsyncQuery`, are no longer skipped (the `unless in_memory_db?` gate
  stays as `it.skipIf(inMemoryDb())`) and are green.
- If the attempt fails, what was tried is recorded here for the operator to rule on.
