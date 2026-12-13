---
title: "Chat Tests: WebPush::PoolTest sees one push subscription too many"
status: in-progress
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11401
claim: "2026-12-13T18:20:52Z"
assignee: "chat-web-push-pool-test-sees-a-leaked-push-subscription"
blocked-by: null
closed-reason: null
---

## Context

The Chat Tests lane fails in `examples/chat/test/lib/web-push/pool.test.ts`, identically in two runs on trails#11396 (jobs 151133807324 and 151134034090), a PR that changes only release tooling and docs:

- line 74, "every notification carries its subscriber's unread room count as the badge": expected `[0, 1, 2]`, got `[0, 0, 1, 2]`.
- line 96, "queueing counts unread rooms per batch, not per subscription": expected `[2, 4]` subscriptions, got `[3, 5]`.

Both see exactly one `push_subscriptions` row more than `examples/chat/test/fixtures/push/subscriptions.yml` holds, for a user with no unread rooms. The lane was skipped on the `main` runs checked (49125459272, 49125420768, 49117466406), so `main` being green does not show it passing. #11396 edits a workflow file, which makes every lane run.

Suspected cause, not reproduced: `Users::PushSubscriptionsControllerForeignWriteTest` (`examples/chat/test/controllers/users/push-subscriptions-controller.test.ts:271-330`) sets `useTransactionalTests = false`, inserts a subscription for `david` through a second SQLite connection, and its `afterEach` only restores mocks. The committed row (`https://fcm.googleapis.com/fcm/send/foreign`) fits the extra one. That file runs before `pool.test.ts` in the same job. Still to explain: why the next file's fixture load does not clear the row.

## Acceptance criteria

- The extra row's origin is confirmed by running the two files in the job's order.
- No row written by a non-transactional chat test is visible to a later test file.
- `pnpm test` in `examples/chat` passes, with `pool.test.ts` unchanged.
